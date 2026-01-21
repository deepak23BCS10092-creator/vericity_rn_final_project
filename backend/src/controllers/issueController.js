const Issue = require('../models/Issue');
const User = require('../models/User');
const config = require('../config');

exports.createIssue = async (req, res) => {
  try {
    const { category, description, latitude, longitude } = req.body;
    const userId = req.userId;

    // Validate required fields
    if (!category || !latitude || !longitude) {
      return res.status(400).json({ message: 'Category, latitude, and longitude are required' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Photo is required' });
    }

    // Rate limiting check (optional)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayIssuesCount = await Issue.countDocuments({
      reporter: userId,
      createdAt: { $gte: today },
    });

    if (todayIssuesCount >= config.maxReportsPerDay) {
      return res.status(429).json({ 
        message: `You can only report ${config.maxReportsPerDay} issues per day` 
      });
    }

    // For now, we'll store the local path. In production, upload to Firebase Storage
    const photoUrl = `/uploads/${req.file.filename}`;

    const parsedLatitude = parseFloat(latitude);
    const parsedLongitude = parseFloat(longitude);

    const issue = new Issue({
      category,
      description: description || '',
      latitude: parsedLatitude,
      longitude: parsedLongitude,
      // Set location so required coordinates are present before validation
      location: {
        type: 'Point',
        coordinates: [parsedLongitude, parsedLatitude], // [longitude, latitude]
      },
      photoUrl,
      reporter: userId,
    });

    await issue.save();

    // Update user's issue count
    await User.findByIdAndUpdate(userId, { $inc: { issuesReported: 1 } });

    res.status(201).json({
      message: 'Issue created successfully',
      issue,
    });
  } catch (error) {
    console.error('Create issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getIssues = async (req, res) => {
  try {
    const { category, status } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const issues = await Issue.find(filter)
      .populate('reporter', 'name email')
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(issues);
  } catch (error) {
    console.error('Get issues error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getNearbyIssues = async (req, res) => {
  try {
    const { latitude, longitude, radius } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const radiusInKm = parseFloat(radius) || 5;
    const radiusInMeters = radiusInKm * 1000;

    const issues = await Issue.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: radiusInMeters,
        },
      },
    })
      .populate('reporter', 'name email')
      .limit(100);

    // Add user verification status
    const userId = req.userId;
    const issuesWithUserStatus = issues.map(issue => {
      const issueObj = issue.toObject();
      issueObj.userVerified = Boolean(issue.verifiedBy.some(id => id.toString() === userId.toString()));
      issueObj.userDisputed = Boolean(issue.disputedBy.some(id => id.toString() === userId.toString()));
      issueObj.isResolved = Boolean(issue.status === 'resolved');
      return issueObj;
    });

    res.json(issuesWithUserStatus);
  } catch (error) {
    console.error('Get nearby issues error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getIssueById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const issue = await Issue.findById(id).populate('reporter', 'name email');

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    const issueObj = issue.toObject();
    issueObj.userVerified = Boolean(issue.verifiedBy.some(id => id.toString() === userId.toString()));
    issueObj.userDisputed = Boolean(issue.disputedBy.some(id => id.toString() === userId.toString()));
    issueObj.isResolved = Boolean(issue.status === 'resolved');

    res.json(issueObj);
  } catch (error) {
    console.error('Get issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.verifyIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Check if user already verified
    if (issue.verifiedBy.includes(userId)) {
      return res.status(400).json({ message: 'You have already verified this issue' });
    }

    // Remove from disputed if exists
    if (issue.disputedBy.includes(userId)) {
      issue.disputedBy = issue.disputedBy.filter(id => id.toString() !== userId.toString());
      issue.disputes -= 1;
    }

    // Add verification
    issue.verifiedBy.push(userId);
    issue.verifications += 1;

    // Update status if threshold reached
    if (issue.verifications >= config.minVerificationsForConfirmation && issue.status === 'reported') {
      issue.status = 'confirmed';
    }

    await issue.save();

    // Update user's verification count
    await User.findByIdAndUpdate(userId, { $inc: { verificationsGiven: 1 } });

    res.json({ message: 'Issue verified successfully', issue });
  } catch (error) {
    console.error('Verify issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.disputeIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Check if user already disputed
    if (issue.disputedBy.includes(userId)) {
      return res.status(400).json({ message: 'You have already disputed this issue' });
    }

    // Remove from verified if exists
    if (issue.verifiedBy.includes(userId)) {
      issue.verifiedBy = issue.verifiedBy.filter(id => id.toString() !== userId.toString());
      issue.verifications -= 1;
    }

    // Add dispute
    issue.disputedBy.push(userId);
    issue.disputes += 1;

    // Update status if disputes are high
    if (issue.disputes > issue.verifications && issue.status !== 'disputed') {
      issue.status = 'disputed';
    }

    await issue.save();

    res.json({ message: 'Issue disputed successfully', issue });
  } catch (error) {
    console.error('Dispute issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.markResolved = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    // Only reporter or admins can mark as resolved
    const user = await User.findById(userId);
    if (issue.reporter.toString() !== userId.toString() && user.role !== 'admin') {
      return res.status(403).json({ message: 'Only the reporter or admin can mark this issue as resolved' });
    }

    issue.status = 'resolved';
    issue.resolvedAt = new Date();
    await issue.save();

    // Update reporter's resolved count
    await User.findByIdAndUpdate(userId, { $inc: { issuesResolved: 1 } });

    res.json({ message: 'Issue marked as resolved', issue });
  } catch (error) {
    console.error('Resolve issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.archiveIssue = async (req, res) => {
  try {
    const { id } = req.params;
    const issue = await Issue.findById(id);

    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    issue.status = 'archived';
    await issue.save();

    res.json({ message: 'Issue archived successfully', issue });
  } catch (error) {
    console.error('Archive issue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateIssueStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['reported', 'confirmed', 'disputed', 'resolved', 'archived'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    issue.status = status;
    if (status === 'resolved' && !issue.resolvedAt) {
      issue.resolvedAt = new Date();
    }
    await issue.save();

    res.json({ message: 'Issue status updated successfully', issue });
  } catch (error) {
    console.error('Update issue status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllIssues = async (req, res) => {
  try {
    const { category, status, page = 1, limit = 50 } = req.query;
    
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const issues = await Issue.find(filter)
      .populate('reporter', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Issue.countDocuments(filter);

    res.json({
      issues,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error('Get all issues error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
