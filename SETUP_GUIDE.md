# VeriCity - Quick Setup Guide

## 🎯 Project Overview
VeriCity is a community-verified civic issue reporting system built with React Native (Expo) and Node.js/Express/MongoDB.

---

## ⚙️ Installation Steps

### 1️⃣ Backend Setup

#### Install MongoDB (if not installed)

**Windows:**
```bash
# Download and install MongoDB Community Server from:
# https://www.mongodb.com/try/download/community

# Or use MongoDB Atlas (cloud):
# https://www.mongodb.com/cloud/atlas
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

#### Configure Backend

1. Navigate to backend folder:
```bash
cd backend
```

2. Dependencies are already installed! If you need to reinstall:
```bash
npm install
```

3. Create `.env` file:
```bash
# Copy the example file
cp .env.example .env

# Or on Windows PowerShell:
Copy-Item .env.example .env
```

4. Edit `.env` with your settings:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/vericity
JWT_SECRET=change_this_to_a_random_secret_string
MAX_REPORTS_PER_USER_PER_DAY=10
MIN_VERIFICATIONS_FOR_CONFIRMATION=3
```

5. Start the backend server:
```bash
# Development mode (auto-reload on changes)
npm run dev

# Or production mode
npm start
```

✅ Backend should now be running on `http://localhost:3000`

---

### 2️⃣ Frontend Setup

#### Get your local IP address

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" under your active network adapter
# Example: 192.168.1.100
```

**macOS/Linux:**
```bash
ifconfig | grep "inet "
# Or:
ip addr show
```

#### Configure Frontend

1. Navigate to app folder:
```bash
cd vericity-app
```

2. Dependencies are already installed!

3. Update API URL in `src/constants/config.js`:
```javascript
// For mobile devices, use your computer's IP address:
export const API_BASE_URL = 'http://YOUR_IP_ADDRESS:3000/api';
// Example: 'http://192.168.1.100:3000/api'

// For web development, you can use localhost:
// The config automatically detects web platform and uses localhost
```

**⚠️ Important:** 
- **Mobile (iOS/Android):** Don't use `localhost` - it won't work on physical devices
  - Use your computer's local network IP address
  - Both your phone and computer must be on the same WiFi network
- **Web:** The config automatically uses `localhost` when running on web platform
  - You can also set `REACT_APP_API_URL` environment variable to override

4. Start Expo:
```bash
npm start
```

5. Run the app:
- **Android Emulator:** Press `a`
- **iOS Simulator:** Press `i` (macOS only)
- **Web Browser:** Press `w` (runs on http://localhost:19006)
- **Physical Device:** 
  - Install "Expo Go" app from App Store/Play Store
  - Scan the QR code shown in terminal

### Web-Specific Setup

For web development, the app automatically detects the platform and uses appropriate API URLs:

1. **Start backend** (must be running on localhost:3000)
2. **Start frontend:**
   ```bash
   cd vericity-app
   npm start
   ```
3. **Press `w`** to open in web browser
4. The app will automatically use `http://localhost:3000/api` for API calls

**Note:** Some features may have limited functionality on web:
- Camera access works but may require HTTPS in production
- Location services work but require user permission
- Push notifications are not available on web

---

## 📱 Testing the App

### Create Test Account
1. Open app
2. Click "Sign Up"
3. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
4. Click "Sign Up"

### Test Issue Reporting
1. Navigate to Map tab
2. Click "+ Report Issue"
3. Select a category (e.g., Pothole)
4. Click camera icon to take/select photo
5. Add description (optional)
6. GPS location is captured automatically
7. Click "Submit Report"

### Test Verification
1. Go to Feed tab
2. Click on any reported issue
3. Click "Verify ✓" or "Dispute ✗"
4. Status updates when threshold is reached (default: 3 verifications)

### Test Admin Features (if you have admin account)
1. Create an admin user in MongoDB:
   ```javascript
   // In MongoDB shell or Compass
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```
2. Login with admin account
3. Admin tab will appear in bottom navigation
4. Access admin moderation screen to manage all issues

---

## 🔧 Troubleshooting

### Backend Issues

**MongoDB connection failed:**
```bash
# Check if MongoDB is running
# Windows:
Get-Service MongoDB

# macOS/Linux:
sudo systemctl status mongodb
```

**Port already in use:**
```bash
# Change PORT in .env file to different number (e.g., 3001)
```

### Frontend Issues

**Cannot connect to backend:**
1. Verify backend is running (`http://localhost:3000/api/health` should work in browser)
2. Check API_BASE_URL uses your IP, not localhost
3. Ensure phone and computer are on same WiFi
4. Disable firewall temporarily to test

**Camera/Location not working:**
- Grant permissions when prompted
- Check device settings if permissions were denied

**Expo build errors:**
```bash
# Clear cache and reinstall
npm start -- --clear
```

---

## 🧪 API Testing

You can test the backend API using Postman or curl:

### Test Health Check
```bash
curl http://localhost:3000/api/health
```

### Test Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

---

## 📁 Project Structure Overview

```
rn_final_project/
│
├── vericity-app/              # Frontend (React Native + Expo)
│   ├── src/
│   │   ├── screens/          # All app screens
│   │   ├── components/       # Reusable UI components
│   │   ├── navigation/       # Navigation config
│   │   ├── contexts/         # Auth context
│   │   ├── services/         # API calls
│   │   ├── utils/            # Helper functions
│   │   └── constants/        # App constants
│   └── App.js               # Entry point
│
├── backend/                  # Backend (Node.js + Express + MongoDB)
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── models/          # Database schemas
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth middleware
│   │   └── config/          # Configuration
│   ├── uploads/            # Uploaded images
│   └── .env                # Environment variables
│
└── README.md               # Main documentation
```

---

## 🚀 Next Steps

1. **Test all features:**
   - Authentication (signup/login)
   - Issue reporting with photo
   - Map view with filters
   - Feed view
   - Issue verification
   - Profile view

2. **Optional Enhancements:**
   - Set up Firebase Storage for images
   - Add push notifications
   - Deploy backend to Heroku/Railway
   - Build Android APK / iOS IPA

3. **Production Deployment:**
   - See deployment guides in main README.md

---

## 💡 Tips

- Keep backend running while testing app
- Use MongoDB Compass to view database contents
- Check backend terminal for API request logs
- Use Expo DevTools for debugging
- Clear app data if you encounter auth issues

---

## 📞 Need Help?

- Check main README.md for detailed documentation
- Backend API docs in backend/README.md
- Review code comments for implementation details

---

**Happy Coding! 🎉**
