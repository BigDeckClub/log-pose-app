# Development Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher) or **yarn** (v1.22 or higher)
- **Expo CLI** (`npm install -g expo-cli`)
- **Firebase CLI** (`npm install -g firebase-tools`)
- **Git**
- **Xcode** (for iOS development, macOS only)
- **Android Studio** (for Android development)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/BigDeckClub/log-pose-app.git
cd log-pose-app
```

### 2. Install Dependencies

#### App Dependencies

```bash
cd app
npm install
```

#### Firebase Functions Dependencies

```bash
cd ../functions
npm install
```

### 3. Environment Setup

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:

```
# Firebase Configuration
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id

# Google Maps API
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 4. Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password, Google, Apple)
3. Create a Firestore database
4. Enable Firebase Storage
5. Download your Firebase config and update `.env`

#### Deploy Firestore Security Rules

```bash
firebase deploy --only firestore:rules
```

#### Deploy Cloud Functions

```bash
cd functions
npm run deploy
```

### 5. Running the App

#### Start the Development Server

```bash
cd app
npx expo start
```

#### Running on iOS Simulator

```bash
npx expo run:ios
```

#### Running on Android Emulator

```bash
npx expo run:android
```

#### Running on Physical Device

1. Install **Expo Go** from App Store or Play Store
2. Scan the QR code from the terminal

### 6. Building for Production

#### EAS Build Setup

```bash
npm install -g eas-cli
eas login
eas build:configure
```

#### Create Development Build

```bash
eas build --profile development --platform all
```

#### Create Production Build

```bash
eas build --profile production --platform all
```

## Project Structure

```
log-pose-app/
├── app/                    # React Native Expo app
│   ├── src/
│   │   ├── app/           # Expo Router screens
│   │   ├── components/    # Reusable components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API and service layers
│   │   ├── store/         # Zustand state stores
│   │   ├── types/         # TypeScript type definitions
│   │   ├── theme/         # Theming and styling
│   │   └── utils/         # Utility functions
│   ├── package.json
│   └── tsconfig.json
├── functions/              # Firebase Cloud Functions
│   ├── src/
│   └── package.json
├── docs/                   # Documentation
└── .github/               # GitHub templates and workflows
```

## Troubleshooting

### Common Issues

#### "Metro bundler failed to start"

```bash
npx expo start --clear
```

#### iOS Build Fails

```bash
cd ios
pod install --repo-update
```

#### Android Build Fails

Clean the build:

```bash
cd android
./gradlew clean
```

#### Firebase Functions Deploy Error

Ensure you're logged in:

```bash
firebase login
firebase use --add
```

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
