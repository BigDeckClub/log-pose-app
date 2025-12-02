# Log Pose Bar Crawl App - Architecture

## Overview

The Log Pose Bar Crawl App is a One Piece-themed bar crawl application featuring navigation, gamification, social features, and scavenger hunt mechanics.

## Technology Stack

### Frontend

- **Framework**: React Native + Expo
- **Language**: TypeScript
- **State Management**: Zustand
- **Maps**: React Native Maps + Google Maps API
- **Animations**: Lottie + React Native Reanimated

### Backend

- **Platform**: Firebase
  - **Authentication**: Firebase Auth
  - **Database**: Cloud Firestore
  - **Storage**: Firebase Storage
  - **Serverless Functions**: Cloud Functions

### Infrastructure

- **Hosting**: Firebase Hosting (web), App Store / Play Store (mobile)
- **CI/CD**: GitHub Actions
- **Monitoring**: Firebase Analytics, Crashlytics

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Mobile App (Expo)                         │
├─────────────────────────────────────────────────────────────────┤
│  UI Layer                                                        │
│  ├── React Navigation (Expo Router)                              │
│  ├── React Native Components                                     │
│  ├── Lottie Animations                                           │
│  └── React Native Reanimated                                     │
├─────────────────────────────────────────────────────────────────┤
│  State Management Layer                                          │
│  ├── Zustand Stores                                              │
│  │   ├── authStore (user authentication state)                   │
│  │   ├── navigationStore (compass & location state)              │
│  │   └── routeStore (bar crawl route state)                      │
│  └── React Query (server state caching)                          │
├─────────────────────────────────────────────────────────────────┤
│  Services Layer                                                  │
│  ├── Firebase Services                                           │
│  │   ├── Auth Service                                            │
│  │   ├── Firestore Service                                       │
│  │   └── Storage Service                                         │
│  ├── Location Service (expo-location)                            │
│  ├── Compass Service (expo-sensors)                              │
│  └── API Services                                                │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Firebase Backend                             │
├─────────────────────────────────────────────────────────────────┤
│  Firebase Auth                                                   │
│  ├── Email/Password Authentication                               │
│  ├── Social Login (Google, Apple)                                │
│  └── Age Verification                                            │
├─────────────────────────────────────────────────────────────────┤
│  Cloud Firestore                                                 │
│  ├── users collection                                            │
│  ├── bars collection                                             │
│  ├── routes collection                                           │
│  ├── checkins collection                                         │
│  ├── crews collection                                            │
│  └── ... (see firestore-schema.md)                               │
├─────────────────────────────────────────────────────────────────┤
│  Cloud Functions                                                 │
│  ├── Auth Triggers (onCreate user)                               │
│  ├── Checkin Processing (verify, rewards)                        │
│  ├── Leaderboard Updates                                         │
│  └── Push Notifications                                          │
├─────────────────────────────────────────────────────────────────┤
│  Firebase Storage                                                │
│  ├── User avatars                                                │
│  ├── Bar images                                                  │
│  └── Challenge proof photos                                      │
└─────────────────────────────────────────────────────────────────┘
```

## Key Features Architecture

### 1. Log Pose Navigation

The signature navigation feature uses device sensors to create an immersive compass experience:

```
Device Magnetometer → Compass Service → Navigation Store → LogPose Component
                                                               │
                                                               ▼
                                                        Animated Needle
                                                        (Reanimated)
```

### 2. Check-in System

```
User Location → Geofence Check → Check-in Request
                                        │
                                        ▼
                              Cloud Function (verify)
                                        │
                                        ▼
                              Reward Processing
                                        │
                                        ▼
                              Firestore Update
                                        │
                                        ▼
                              Push Notification
```

### 3. Gamification System

- **Berries**: In-app currency earned through check-ins and challenges
- **Pirate Ranks**: Progression system from "Cabin Boy" to "Pirate King"
- **Badges**: Achievement system for special accomplishments
- **Leaderboards**: Weekly, monthly, and all-time rankings

## Data Flow

### Authentication Flow

1. User opens app → Check auth state
2. If not authenticated → Show login/register screens
3. Age verification required for first-time users
4. On successful auth → Sync user data from Firestore
5. Subscribe to real-time user updates

### Navigation Flow

1. User selects route or destination
2. App requests location permissions
3. Start location tracking (expo-location)
4. Start compass tracking (expo-sensors)
5. Calculate bearing to destination
6. Update LogPose needle animation
7. Trigger check-in when within geofence

## Security Considerations

- All API calls authenticated via Firebase Auth tokens
- Firestore Security Rules enforce data access control
- Age verification required for app access
- Location data processed locally, minimal server storage
- Check-in verification prevents spoofing

## Performance Optimizations

- Lazy loading of route data
- Image caching for bar photos
- Optimistic UI updates for check-ins
- Background location tracking battery optimization
- Firestore query pagination

## Scalability

- Serverless architecture scales automatically
- Firestore handles concurrent users
- Cloud Functions auto-scale with demand
- CDN for static assets
