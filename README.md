# 🎵 SoundScape - Music Discovery & Streaming App

A modern, fully-featured music discovery and streaming application built with React Native, Expo, and TypeScript. Features a complete authentication system, real-time music playback, personalized recommendations, and an intuitive user interface.

> **Production-Ready | Fully Typed | Mobile Optimized**

## ✨ Features

- **Authentication System**
  - Email/Password registration and login
  - Profile setup with photo upload
  - Favorite artists and genres selection
  - Secure user persistence

- **Theme System** 🎨
  - Light Mode: Bright, clean interface
  - Dark Mode: Low-light optimized interface
  - Auto Mode: System preference detection
  - Theme persistence across sessions
  - Customizable color palettes

- **Music Discovery**
  - Personalized recommendations
  - Trending tracks and playlists
  - Artist browsing and following
  - Search functionality
  - Genre-based filtering

- **Music Playback**
  - Play/Pause/Stop controls
  - Progress tracking
  - Duration display
  - Mini player in tab navigation

- **User Library**
  - Save favorite tracks
  - Manage playlists
  - View user profile
  - Track playback history

- **Mobile Optimizations**
  - Responsive design (mobile-first)
  - Touch-friendly UI (44x44+ hit targets)
  - Haptic feedback on interactions
  - Optimized performance with React.memo

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app (for testing on device)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/DJE-2006/Exercise-5.git
cd streaming-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run web
```

4. For mobile testing:
```bash
npx expo start
```

Then scan the QR code with Expo Go app.

## 📁 Project Structure

```
streaming-app/
├── app/                      # Expo Router file-based routing
│   ├── auth/                # Authentication screens
│   │   ├── login.tsx        # Login page
│   │   ├── register.tsx     # Registration page
│   │   └── onboarding.tsx   # Profile setup
│   ├── (tabs)/              # Main tab navigation
│   │   ├── index.tsx        # Home screen
│   │   ├── explore.tsx      # Search & discover
│   │   ├── library.tsx      # User library
│   │   └── profile.tsx      # User profile
│   └── _layout.tsx          # Root layout
├── components/              # Reusable components
│   ├── track-item.tsx       # Track list item
│   ├── playlist-card.tsx    # Playlist card
│   ├── artist-card.tsx      # Artist card
│   └── music-player.tsx     # Mini player
├── contexts/                # Global state management
│   ├── auth-context.tsx     # Authentication state
│   └── player-context.tsx   # Player state
├── hooks/                   # Custom React hooks
│   └── use-audio-player.ts  # Audio playback hook
├── utils/                   # Utility functions
│   ├── music-data.ts        # Mock API & data
│   └── validation.ts        # Form validation
├── constants/               # App constants
│   ├── colors.ts            # Color palette
│   └── theme.ts             # Theme configuration
└── types/                   # TypeScript interfaces
    └── index.ts             # Type definitions
```

## 🔧 Tech Stack

- **Frontend**: React Native 0.81.5, Expo 54.0.33
- **Language**: TypeScript 5.9
- **Navigation**: Expo Router 6.0
- **State Management**: React Context API
- **Forms**: React Hook Form
- **Audio**: expo-av
- **Icons**: MaterialCommunityIcons
- **Storage**: AsyncStorage

## 📱 Authentication Flow

1. **Welcome Screen** - Choose login or register
2. **Login/Register** - Email and password validation
3. **Onboarding** - Complete profile (photo, name, favorite artists)
4. **Home** - Personalized music discovery
5. **Logout** - Clear session and return to login

## 🎨 Design System

- **Color Palette**: Spotify-inspired green (#1DB954) + dark theme
- **Typography**: Consistent font sizing with responsive adjustments
- **Spacing**: 8px base unit grid system
- **Elevation**: Subtle shadow and depth effects
- **Accessibility**: 44x44+ touch targets, clear color contrast

## 🌙 Theme System

The app features a comprehensive theme system supporting multiple display modes:

- **Light Mode** - Bright, clean interface optimized for daytime use
- **Dark Mode** - Dark interface for low-light environments
- **Auto Mode** - Automatically switches based on system preferences

### Quick Theme Usage

Access theme settings in the **Profile** tab under "Theme Settings". Users can:
- Switch between Light, Dark, and Auto modes
- See current effective theme
- Theme preference automatically persists

### For Developers

Use the `useTheme()` hook to access theme colors in any component:

```typescript
import { useTheme } from '@/hooks/use-app-theme';

export function MyComponent() {
  const { colors, isDark } = useTheme();
  
  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>Themed content</Text>
    </View>
  );
}
```

**For complete theme customization guide, see [THEME_SYSTEM.md](./THEME_SYSTEM.md)**

## 🔐 Security

- Passwords validated for strength (8+ chars, uppercase, lowercase, number)
- Email format validation
- User data persisted securely with AsyncStorage
- All sensitive operations include error handling
- Form inputs sanitized and validated

## ⚙️ Configuration

### Environment Variables

Create `.env.local` for local development:

```env
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_API_KEY=your_api_key
```

### Build Configuration

See `app.json` for:
- App name and version
- Build settings
- Permissions
- Plugins

## 📦 Building for Production

### Web Build:
```bash
npx expo export --platform web
```

### iOS Build:
```bash
eas build --platform ios
```

### Android Build:
```bash
eas build --platform android
```

## 🧪 Testing

All code paths verified for:
- Authentication flow (login/register/logout)
- Audio playback (play/pause/stop)
- Navigation and routing
- Form validation
- Error handling

## 🚀 Deployment

### Deploy to Expo:
```bash
npx expo publish
```

### Deploy to GitHub Pages (Web):
```bash
npx expo export --platform web
# Upload dist/ folder to GitHub Pages
```

## 📝 Available Scripts

- `npm run web` - Start web development server
- `npm run android` - Start Android development
- `npm run ios` - Start iOS development
- `npm run lint` - Run ESLint

## 🔄 State Management

### AuthContext
Manages:
- User authentication state
- Login/signup/logout
- Profile updates
- Session persistence

### PlayerContext
Manages:
- Current playing track
- Playback state
- Play position and duration

## 🎯 Performance Optimizations

- React.memo on list components to prevent unnecessary re-renders
- useCallback for event handlers
- Proper FlatList key extraction
- Image optimization with Unsplash CDN
- Lazy loading of components

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💼 Author

Created as part of Exercise-5 project.

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📞 Support

For issues and feature requests, please open an issue on GitHub.

---

**Built with ❤️ using React Native & Expo**

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
#   E x e r c i s e - 7  
 