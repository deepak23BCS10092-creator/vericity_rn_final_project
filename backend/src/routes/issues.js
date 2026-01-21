const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const issueController = require('../controllers/issueController');
const authMiddleware = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'issue-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only JPEG and PNG images are allowed'));
  },
});

// All routes require authentication
router.use(authMiddleware);

const adminMiddleware = require('../middleware/admin');

router.post('/', upload.single('photo'), issueController.createIssue);
router.get('/', issueController.getIssues);
router.get('/nearby', issueController.getNearbyIssues);
router.get('/:id', issueController.getIssueById);
router.post('/:id/verify', issueController.verifyIssue);
router.post('/:id/dispute', issueController.disputeIssue);
router.patch('/:id/resolve', issueController.markResolved);

// Admin routes
router.get('/admin/all', adminMiddleware, issueController.getAllIssues);
router.patch('/admin/:id/status', adminMiddleware, issueController.updateIssueStatus);
router.patch('/admin/:id/archive', adminMiddleware, issueController.archiveIssue);

module.exports = router;
