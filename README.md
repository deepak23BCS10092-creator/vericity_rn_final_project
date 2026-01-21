# VeriCity - Community-Verified Civic Issue Reporting System

A full-stack React Native mobile application that enables citizens to report, verify, and track civic issues with real-time community verification.

## 📱 Features

### Core Features (MVP)
- ✅ **Authentication**: Email/password signup & login with JWT
- 📸 **Report Issues**: Camera integration, GPS auto-capture, category selection
- 🗺️ **Interactive Map**: View nearby issues with category filters
- 📋 **Issue Feed**: Browse issues sorted by proximity and status
- ✓ **Community Verification**: Verify or dispute reported issues
- 📊 **Issue Lifecycle**: Track status from reported → confirmed → resolved
- 👤 **User Profile**: View statistics and account information

### Issue Categories
- 🕳️ Pothole
- 🚧 Lane Blocking
- 🗑️ Garbage
- 💧 Water Leakage
- 🚦 Signal Fault

### Issue States
- **Reported**: Newly submitted
- **Confirmed**: Minimum verifications reached (default: 3)
- **Disputed**: More disputes than verifications
- **Resolved**: Marked as fixed
- **Archived**: Closed issues

## 🏗️ Project Structure

```
rn_final_project/
├── vericity-app/          # React Native frontend (Expo)
│   ├── src/
│   │   ├── screens/       # App screens
│   │   ├── components/    # Reusable components
│   │   ├── navigation/    # Navigation setup
│   │   ├── contexts/      # React contexts (Auth)
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   └── constants/     # App constants
│   └── App.js
│
└── backend/               # Node.js/Express backend
    ├── src/
    │   ├── controllers/   # Business logic
    │   ├── models/        # MongoDB models
    │   ├── routes/        # API routes
    │   ├── middleware/    # Auth & validation
    │   └── config/        # Configuration
    └── uploads/           # Uploaded images
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn
- Expo CLI
- Android Studio / Xcode (for mobile testing)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/vericity
   JWT_SECRET=your_super_secret_key_here
   MAX_REPORTS_PER_USER_PER_DAY=10
   MIN_VERIFICATIONS_FOR_CONFIRMATION=3
   ```

5. **Start MongoDB** (if running locally)
   ```bash
   # Windows
   mongod

   # macOS/Linux
   sudo systemctl start mongod
   ```

6. **Run the server**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

   Server will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to app directory**
   ```bash
   cd vericity-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Update API configuration**
   
   Edit `src/constants/config.js` and set your backend URL:
   ```javascript
   export const API_BASE_URL = 'http://YOUR_IP_ADDRESS:3000/api';
   ```
   
   **Note**: Use your computer's local IP (not localhost) when testing on physical devices.

4. **Start Expo**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app (physical device)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout (requires auth)

### Issues
- `POST /api/issues` - Create new issue (requires auth, multipart/form-data)
- `GET /api/issues` - Get all issues with filters
- `GET /api/issues/nearby?latitude={lat}&longitude={lon}&radius={km}` - Get nearby issues
- `GET /api/issues/:id` - Get issue details
- `POST /api/issues/:id/verify` - Verify an issue
- `POST /api/issues/:id/dispute` - Dispute an issue
- `PATCH /api/issues/:id/resolve` - Mark issue as resolved

## 🔧 Tech Stack

### Mobile App
- **React Native** (Expo)
- **React Navigation** - Navigation
- **Expo Camera** - Photo capture
- **Expo Location** - GPS tracking
- **React Native Maps** - Map display
- **Axios** - HTTP client
- **AsyncStorage** - Local storage

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database with GeoJSON support
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads

## 📝 Usage Flow

1. **Sign Up / Login**
   - Create account or login with existing credentials

2. **Browse Issues**
   - View map with issue markers
   - Browse feed sorted by distance
   - Filter by category or status

3. **Report New Issue**
   - Select category
   - Take photo
   - GPS automatically captured
   - Add optional description
   - Submit report

4. **Verify/Dispute Issues**
   - View issue details
   - Verify if legitimate
   - Dispute if fake/incorrect
   - Status updates automatically

5. **Mark Resolved**
   - Reporter can mark issue as resolved
   - Updates visible to all users

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Rate limiting on issue creation
- Input validation
- File upload restrictions

## 📊 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  issuesReported: Number,
  verificationsGiven: Number,
  issuesResolved: Number,
  createdAt: Date
}
```

### Issue Model
```javascript
{
  category: Enum,
  description: String,
  latitude: Number,
  longitude: Number,
  location: GeoJSON Point,
  photoUrl: String,
  status: Enum,
  reporter: ObjectId,
  verifications: Number,
  disputes: Number,
  verifiedBy: [ObjectId],
  disputedBy: [ObjectId],
  resolvedAt: Date,
  createdAt: Date
}
```

## 🛠️ Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd vericity-app
npm test
```

### Building for Production

**Android APK**
```bash
cd vericity-app
eas build --platform android
```

**iOS IPA**
```bash
cd vericity-app
eas build --platform ios
```

## 📱 Screenshots

*Add screenshots of your app here*

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Sai Deepak CH**  
Roll No: 23BCS10092

## 🙏 Acknowledgments

- React Native community
- Expo team
- MongoDB documentation
- All contributors

---

**Built with ❤️ for better civic engagement**
