# Firebase Authentication Setup Guide

This guide explains how to set up Firebase Authentication for email/password and Google OAuth sign-in.

## Prerequisites

- Firebase project created at [Firebase Console](https://console.firebase.google.com)
- Google Cloud Console access for OAuth configuration

## Step 1: Firebase Project Setup

### 1.1 Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Click the gear icon → Project Settings
4. Scroll to "Your apps" section
5. Click on the Web app (or create one if needed)
6. Copy the configuration object

Your config will look like:
```javascript
apiKey: "AIzaSyD..."
authDomain: "your-project.firebaseapp.com"
projectId: "your-project-id"
storageBucket: "your-project.appspot.com"
messagingSenderId: "123456789"
appId: "1:123456789:web:abc123def456"
```

### 1.2 Update firebase.js

Open `firebase.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',           // Paste your API key
  authDomain: 'YOUR_AUTH_DOMAIN',   // e.g., my-app-12345.firebaseapp.com
  projectId: 'YOUR_PROJECT_ID',     // e.g., my-app-12345
  storageBucket: 'YOUR_STORAGE_BUCKET', // e.g., my-app-12345.appspot.com
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID', // Long number
  appId: 'YOUR_APP_ID',            // e.g., 1:123456789:web:abc...
};
```

## Step 2: Enable Authentication Methods

### 2.1 Email/Password Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **Email/Password**
3. Enable **Email/Password** and **Email link (passwordless sign-in)**
4. Click **Save**

### 2.2 Google Sign-In

1. In Authentication → Sign-in method
2. Click **Google**
3. Enable **Google**
4. You'll need a **Support email** - enter a valid email
5. Click **Save**

## Step 3: Set Up Google OAuth (Mobile)

### 3.1 Generate OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Make sure your Firebase project is selected
3. Navigate to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. If prompted, configure the OAuth consent screen first:
   - Choose **External** user type
   - Fill in app name (e.g., "SoundScape")
   - Add your email as support email
   - Add scopes: `email` and `profile`

### 3.2 Create Android OAuth Credentials

1. Back in Credentials page, click **Create Credentials** → **OAuth 2.0 Client ID**
2. Choose **Android**
3. Get your app's SHA-1 fingerprint:
   ```bash
   # For development (expo):
   # Skip for now, Expo handles this
   ```
4. Leave package name blank for now (Expo will handle)
5. Copy the **Client ID** when created

### 3.3 Create Web OAuth Credentials

1. Click **Create Credentials** → **OAuth 2.0 Client ID**
2. Choose **Web application**
3. Add authorized redirect URIs:
   - `http://localhost:19006`
   - Your actual Expo development URL
4. Copy the **Client ID**

## Step 4: Configure app/(auth)/login.jsx

Update the Google Client ID in `app/(auth)/login.jsx`:

```javascript
// Around line 12
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
// Replace with your Web OAuth Client ID from step 3.3
```

Your Client ID format: `123456789-abcdefghijklmnop.apps.googleusercontent.com`

## Step 5: Test Locally

### 5.1 Start Development Server

```bash
npm start
# or
expo start
```

### 5.2 Test Email/Password Sign-In

1. Open the app in Expo Go or browser
2. Go to "Create Account" tab
3. Enter:
   - Full Name: Test User
   - Email: test@example.com
   - Password: MyPassword123!
4. Click "Create Account"
5. You should be redirected to home screen

### 5.3 Test Email/Password Sign-In (Existing Account)

1. Click "Sign In" tab
2. Enter the email and password from 5.2
3. Click "Sign In"
4. You should be redirected to home screen

### 5.4 Test Google Sign-In

1. Click "Continue with Google"
2. You'll be redirected to Google sign-in
3. Sign in with your Google account
4. You should be redirected to home screen
5. On home screen, you'll see "Google" as the provider

## Step 6: User Data Flow

### Creating an Account (Email/Password)

```
User enters: name, email, password
↓
createUserWithEmailAndPassword(auth, email, password)
↓
updateProfile(user, { displayName: name })
↓
Automatically signed in
↓
onAuthStateChanged detects user
↓
Redirected to /(home)
```

### Signing In (Email/Password)

```
User enters: email, password
↓
signInWithEmailAndPassword(auth, email, password)
↓
Automatically signed in
↓
onAuthStateChanged detects user
↓
Redirected to /(home)
```

### Signing In (Google)

```
User clicks "Continue with Google"
↓
Google OAuth prompt opens
↓
User signs in with Google
↓
ID token received
↓
signInWithCredential(auth, GoogleAuthProvider.credential(id_token))
↓
Firebase creates/links account
↓
Automatically signed in
↓
onAuthStateChanged detects user
↓
Redirected to /(home)
```

### Signing Out

```
User clicks "Sign Out" on home screen
↓
signOut(auth) called
↓
Session cleared from AsyncStorage
↓
onAuthStateChanged detects no user
↓
Redirected to /(auth)/login
```

## Troubleshooting

### "GOOGLE_CLIENT_ID is not configured"

**Problem**: Google sign-in button doesn't work
**Solution**: 
1. Make sure you've replaced `YOUR_GOOGLE_CLIENT_ID` in `login.jsx`
2. Use the Web OAuth Client ID from Google Cloud Console
3. Format should be: `123456789-abc.apps.googleusercontent.com`

### Firebase Config Not Loading

**Problem**: App crashes with "Firebase not initialized"
**Solution**:
1. Check all Firebase config values in `firebase.js`
2. Make sure `apiKey` is the Web API key (not Server API key)
3. Verify `projectId` matches your Firebase project

### Google Sign-In Fails

**Problem**: "Invalid Client" or redirect URI error
**Solution**:
1. Make sure your redirect URI is registered in Google Cloud Console
2. For development: add `http://localhost:19006`
3. For Expo: check your development URL
4. Restart development server after changes

### User Session Not Persisting

**Problem**: User gets logged out after app restart
**Solution**:
1. Firebase Auth is configured with `getReactNativePersistence(AsyncStorage)`
2. Make sure AsyncStorage permission is granted
3. Check device storage isn't full
4. Try reinstalling the app

## Security Best Practices

✅ **Do:**
- Store sensitive data in Firebase (passwords, tokens)
- Use HTTPS only
- Validate all user inputs on front-end and back-end
- Enable rate limiting on authentication endpoints
- Use strong password requirements

❌ **Don't:**
- Store API keys in client code (use environment variables for production)
- Log user credentials
- Store sensitive data in AsyncStorage without encryption
- Disable CORS for security endpoints

## Production Deployment

### Before Going Live:

1. **Security Rules**: Set up Firestore/Realtime Database rules
2. **Custom Domain**: Use your custom domain for authDomain
3. **Email Verification**: Implement email verification for new accounts
4. **Two-Factor Authentication**: Consider enabling 2FA
5. **Rate Limiting**: Configure in Firebase console
6. **Environment Variables**: Use `.env.local` for sensitive configs

### Production Firebase Config:

```javascript
// .env.local (not in version control)
EXPO_PUBLIC_FIREBASE_API_KEY=your_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
// ... etc
```

Then in `firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  // ... other fields
};
```

## File Structure

```
app/
├── _layout.jsx                 # Root layout with auth listener
├── (auth)/
│   ├── _layout.jsx             # Auth stack layout
│   └── login.jsx               # Login/signup screen
└── (home)/
    ├── _layout.jsx             # Home stack layout
    └── index.jsx               # Home/profile screen
firebase.js                      # Firebase initialization
```

## Next Steps

1. ✅ Set up Firebase Authentication
2. ✅ Configure Google OAuth
3. ✅ Update firebase.js with credentials
4. ✅ Update login.jsx with Google Client ID
5. ✅ Test locally
6. 📱 Deploy to production
7. 🔐 Add additional security features

## Support

For more information:
- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [React Native Firebase Guide](https://github.com/invertase/react-native-firebase)
- [Expo Auth Session Docs](https://docs.expo.dev/guides/authentication/)
