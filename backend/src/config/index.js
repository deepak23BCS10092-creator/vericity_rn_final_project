require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/vericity',
  jwtSecret: process.env.JWT_SECRET || 'default_secret_change_in_production',
  jwtExpiry: '7d',
  maxReportsPerDay: parseInt(process.env.MAX_REPORTS_PER_USER_PER_DAY) || 10,
  minVerificationsForConfirmation: parseInt(process.env.MIN_VERIFICATIONS_FOR_CONFIRMATION) || 3,
  firebaseServiceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH,
  firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
};
