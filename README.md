# Notes Mobile App

A simple and elegant Notes mobile application built with **React Native** and **Expo SDK 55**.

## Features

✅ **User Authentication**
- Sign up with name, email, and password
- Login with email and password
- Secure local storage using AsyncStorage

✅ **Notes Management**
- Create new notes with title and content
- View all notes in a clean list
- Delete notes with confirmation
- Pull-to-refresh functionality

✅ **User Profile**
- View profile information
- Display profile avatar with initial
- Show member since date
- Logout functionality

✅ **Modern UI/UX**
- Clean and intuitive design
- Rounded cards with shadows
- Bottom tab navigation
- Responsive layout
- Icon-based navigation

## Technology Stack

- **React Native** with Expo SDK 55
- **React Navigation** (Stack & Bottom Tabs)
- **AsyncStorage** for local data persistence
- **Expo Vector Icons** for UI icons
- **Functional Components** with React Hooks

## Project Structure

```
NotesApp/
├── App.js                      # Main app entry point
├── screens/
│   ├── LoginScreen.js          # Login authentication screen
│   ├── SignupScreen.js         # User registration screen
│   ├── NotesScreen.js          # Display all notes
│   ├── CreateNoteScreen.js     # Create new notes
│   └── ProfileScreen.js        # User profile and logout
├── components/
│   └── NoteCard.js             # Reusable note card component
├── navigation/
│   ├── AuthNavigator.js        # Stack navigation for auth
│   └── MainNavigator.js        # Bottom tab navigation for main app
├── storage/
│   └── asyncStorage.js         # AsyncStorage utilities
├── package.json
├── app.json
└── babel.config.js
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Steps

1. **Install dependencies:**
   ```bash
   cd NotesApp
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on device/simulator:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Or scan the QR code with Expo Go app on your phone

## How to Use

### 1. Sign Up
- Open the app
- Click "Sign Up"
- Enter your name, email, and password
- Click "Sign Up" button

### 2. Login
- Enter your email and password
- Click "Login" button

### 3. Create Notes
- Tap the "Create" tab at the bottom
- Enter note title and content
- Click "Save Note"

### 4. View Notes
- All notes are displayed on the "Notes" tab
- Pull down to refresh the list

### 5. Delete Notes
- Tap the trash icon on any note card
- Confirm deletion

### 6. Profile
- View your profile on the "Profile" tab
- Click "Logout" to sign out

## Key Features Implementation

### Authentication
- User credentials stored securely in AsyncStorage
- Email validation on signup
- Duplicate email check
- Session persistence

### Data Persistence
- All notes saved locally using AsyncStorage
- User session management
- Auto-login on app restart

### Navigation
- Stack Navigator for authentication flow
- Bottom Tab Navigator for main app
- Smooth transitions between screens

## Customization

You can customize the app's appearance by modifying the styles in each component file. All colors, spacing, and shadows are defined in StyleSheet objects.

### Main Colors:
- Primary: `#007AFF`
- Background: `#f5f5f5`
- Text: `#333`
- Danger: `#FF3B30`

## Troubleshooting

**Issue: Metro bundler error**
- Solution: Clear cache with `expo start -c`

**Issue: AsyncStorage not found**
- Solution: Reinstall dependencies `npm install`

**Issue: Navigation errors**
- Solution: Ensure react-native-gesture-handler is properly imported

## SDK Compatibility

This project is built with **Expo SDK 55** and is compatible with:
- React Native 0.76.5
- React 18.3.1
- React Navigation 6.x

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please refer to the official documentation:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
