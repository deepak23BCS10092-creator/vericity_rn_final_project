# VeriCity - Testing Checklist

Use this checklist to verify all features are working correctly.

## 🔧 Pre-Testing Setup

- [ ] MongoDB is installed and running
- [ ] Backend dependencies installed (`cd backend && npm install`)
- [ ] Frontend dependencies installed (`cd vericity-app && npm install`)
- [ ] `.env` file created in backend folder
- [ ] API URL updated in `vericity-app/src/constants/config.js` with your IP address

## 🖥️ Backend Testing

### Server Start
- [ ] Backend starts without errors
- [ ] Can access http://localhost:3000/api/health in browser
- [ ] MongoDB connection successful (check terminal logs)

### API Endpoints (using Postman/Thunder Client/curl)
- [ ] POST /api/auth/signup - Creates new user
- [ ] POST /api/auth/login - Returns JWT token
- [ ] POST /api/auth/logout - Logs out successfully
- [ ] POST /api/issues - Creates issue (requires auth + photo)
- [ ] GET /api/issues - Returns issue list
- [ ] GET /api/issues/nearby - Returns nearby issues
- [ ] GET /api/issues/:id - Returns issue details
- [ ] POST /api/issues/:id/verify - Verifies issue
- [ ] POST /api/issues/:id/dispute - Disputes issue
- [ ] PATCH /api/issues/:id/resolve - Marks as resolved

## 📱 Frontend Testing

### Authentication Flow
- [ ] App loads successfully
- [ ] Signup screen visible
- [ ] Can create new account
- [ ] Validation works (empty fields, password mismatch)
- [ ] Auto-login after signup
- [ ] Can logout
- [ ] Can login with existing account
- [ ] Invalid credentials show error
- [ ] Token persists after app restart

### Report Issue Screen
- [ ] Screen accessible from Map view
- [ ] All 5 categories displayed with icons
- [ ] Can select category (visual feedback)
- [ ] Camera/gallery picker works
- [ ] Photo preview shows after selection
- [ ] GPS location captured automatically
- [ ] Location shows coordinates
- [ ] Can add description (optional)
- [ ] Submit button works
- [ ] Validation prevents submission without photo/category
- [ ] Success message appears
- [ ] Returns to previous screen after submit

### Map Screen
- [ ] Map loads with user location
- [ ] User location marker visible (blue dot)
- [ ] Issues display as markers
- [ ] Markers show correct category icons
- [ ] Markers colored by status
- [ ] Filter bar works
  - [ ] "All" shows all issues
  - [ ] Category filters work individually
- [ ] Clicking marker navigates to issue detail
- [ ] Refresh button reloads issues
- [ ] "Report Issue" button navigates to report screen

### Feed Screen
- [ ] Issues list loads
- [ ] Issues sorted by distance
- [ ] Distance displayed correctly
- [ ] Category badges show correct icons
- [ ] Status badges colored correctly
- [ ] Verification/dispute counts visible
- [ ] Pull-to-refresh works
- [ ] Status filters work
  - [ ] All
  - [ ] Reported
  - [ ] Confirmed
  - [ ] Disputed
  - [ ] Resolved
  - [ ] Archived
- [ ] Clicking issue navigates to detail screen
- [ ] Empty state shows when no issues

### Issue Detail Screen
- [ ] Issue photo displays
- [ ] Category and status badges correct
- [ ] Description shows (if present)
- [ ] Location distance calculated
- [ ] Report date formatted properly
- [ ] Reporter name visible
- [ ] Verification count accurate
- [ ] Dispute count accurate
- [ ] "Verify" button works
  - [ ] Count increments
  - [ ] Button changes to "✓ Verified"
  - [ ] Can't verify twice
- [ ] "Dispute" button works
  - [ ] Count increments
  - [ ] Button changes to "✗ Disputed"
  - [ ] Can't dispute twice
- [ ] Can switch from verify to dispute
- [ ] Can switch from dispute to verify
- [ ] Status updates when threshold reached (3 verifications)
- [ ] "Mark as Resolved" button visible for reporter
- [ ] "Mark as Resolved" works
- [ ] Resolved banner shows for resolved issues

### Profile Screen
- [ ] User name displays
- [ ] User email displays
- [ ] Avatar shows first letter of name
- [ ] Statistics show:
  - [ ] Issues reported
  - [ ] Verifications given
  - [ ] Issues resolved
- [ ] Menu items visible
- [ ] Logout button works
- [ ] Logout confirmation dialog appears
- [ ] App returns to login after logout

### Navigation
- [ ] Bottom tabs work
  - [ ] Map tab
  - [ ] Feed tab
  - [ ] Profile tab
- [ ] Back navigation works
- [ ] Deep linking to issue details works
- [ ] Headers show correct titles

## 🔄 Integration Testing

### Complete User Journey
- [ ] New user signs up
- [ ] User reports first issue with photo
- [ ] Issue appears on map
- [ ] Issue appears in feed
- [ ] Second user can see the issue
- [ ] Second user verifies the issue
- [ ] Verification count increases
- [ ] After 3 verifications, status becomes "Confirmed"
- [ ] Original reporter marks issue as resolved
- [ ] Status changes to "Resolved"
- [ ] All users see updated status

### Edge Cases
- [ ] Handles network errors gracefully
- [ ] Shows loading states
- [ ] Handles location permission denied
- [ ] Handles camera permission denied
- [ ] Handles invalid token (expired/wrong)
- [ ] Handles large images
- [ ] Handles no internet connection
- [ ] Handles slow network
- [ ] Rate limiting works (11th report blocked)

## 📊 Data Validation

### Database Checks (MongoDB Compass or CLI)
- [ ] Users collection has entries
- [ ] Passwords are hashed
- [ ] Issues collection has entries
- [ ] GeoJSON location field correct format
- [ ] Issue status updates in database
- [ ] Verification arrays update correctly
- [ ] User statistics update correctly

## 🎨 UI/UX Testing

### Visual Checks
- [ ] No overlapping text
- [ ] Icons display correctly
- [ ] Colors match design
- [ ] Buttons have proper states (disabled, active)
- [ ] Forms are readable
- [ ] Loading indicators appear
- [ ] Error messages are clear

### Performance
- [ ] App starts quickly
- [ ] Map loads without lag
- [ ] Image upload reasonable speed
- [ ] List scrolling smooth
- [ ] Navigation transitions smooth

## 🐛 Known Issues to Check

- [ ] Map works on both Android and iOS
- [ ] Camera works on both platforms
- [ ] Location works on both platforms
- [ ] Images display correctly on both platforms

## ✅ Final Verification

- [ ] All core features working
- [ ] No critical bugs
- [ ] App doesn't crash
- [ ] Backend stable
- [ ] Documentation accurate
- [ ] Setup guide works

---

## 📝 Testing Notes

Use this space to note any issues found:

```
Issue: 
Steps to reproduce:
Expected:
Actual:
Priority: [High/Medium/Low]
```

---

**Testing Date:** _____________

**Tester:** _____________

**Result:** [ ] All tests passed  [ ] Issues found (see notes)
