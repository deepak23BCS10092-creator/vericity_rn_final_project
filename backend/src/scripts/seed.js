/**
 * Seed script to create an admin user, a regular user, and sample issues.
 * Usage:
 *   npm run seed
 *
 * Requires MongoDB running and the same .env used by the app.
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const config = require('../config');
const User = require('../models/User');
const Issue = require('../models/Issue');

const ADMIN_EMAIL = 'admin@vericity.local';
const USER_EMAIL = 'citizen@vericity.local';
const DEFAULT_PASSWORD = 'password123';

const sampleIssues = [
  {
    category: 'pothole',
    description: 'Large pothole near the crosswalk. Needs urgent fix.',
    latitude: 37.7749,
    longitude: -122.4194,
    status: 'reported',
    photoUrl: 'https://via.placeholder.com/600x400.png?text=Pothole',
  },
  {
    category: 'garbage',
    description: 'Overflowing trash bins on the corner.',
    latitude: 37.7755,
    longitude: -122.4183,
    status: 'confirmed',
    verifications: 4,
    photoUrl: 'https://via.placeholder.com/600x400.png?text=Garbage',
  },
  {
    category: 'signal_fault',
    description: 'Traffic signal blinking red at 3rd & Market.',
    latitude: 37.7762,
    longitude: -122.4172,
    status: 'disputed',
    disputes: 3,
    verifications: 1,
    photoUrl: 'https://via.placeholder.com/600x400.png?text=Signal+Fault',
  },
  {
    category: 'water_leakage',
    description: 'Water leak near hydrant, flowing into the street.',
    latitude: 37.7771,
    longitude: -122.4161,
    status: 'resolved',
    resolvedAt: new Date(),
    photoUrl: 'https://via.placeholder.com/600x400.png?text=Water+Leakage',
  },
];

async function upsertUser(email, password, role = 'user') {
  const existing = await User.findOne({ email });
  const hashed = await bcrypt.hash(password, 10);
  if (existing) {
    existing.password = hashed;
    existing.role = role;
    await existing.save();
    return existing;
  }
  const user = new User({
    name: role === 'admin' ? 'Admin User' : 'Citizen User',
    email,
    password: hashed,
    role,
  });
  await user.save();
  return user;
}

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(config.mongoUri);
  console.log('Connected.');

  console.log('Creating users...');
  const admin = await upsertUser(ADMIN_EMAIL, DEFAULT_PASSWORD, 'admin');
  const citizen = await upsertUser(USER_EMAIL, DEFAULT_PASSWORD, 'user');
  console.log(`Admin: ${admin.email}`);
  console.log(`User: ${citizen.email}`);

  console.log('Seeding issues...');
  for (const issueData of sampleIssues) {
    const exists = await Issue.findOne({ description: issueData.description });
    if (exists) {
      continue;
    }
    const issue = new Issue({
      ...issueData,
      reporter: citizen._id,
      location: {
        type: 'Point',
        coordinates: [issueData.longitude, issueData.latitude],
      },
    });
    await issue.save();
  }
  console.log('Issues seeded.');

  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
