# Firestore NoSQL Schema

## Overview

This document describes the Cloud Firestore database structure for the Log Pose Bar Crawl App. Firestore is a NoSQL document database that organizes data into collections and documents.

## Collections Structure

```
firestore/
├── users/
│   └── {userId}/
│       ├── private/
│       │   └── settings
│       ├── badges/
│       │   └── {badgeId}
│       └── checkins/
│           └── {checkinId}
├── bars/
│   └── {barId}/
│       ├── drinks/
│       │   └── {drinkId}
│       └── reviews/
│           └── {reviewId}
├── routes/
│   └── {routeId}/
│       └── bars/
│           └── {barOrderId}
├── crews/
│   └── {crewId}/
│       ├── members/
│       │   └── {memberId}
│       └── sessions/
│           └── {sessionId}
├── regions/
│   └── {regionId}
├── challenges/
│   └── {challengeId}
├── badges/
│   └── {badgeId}
├── leaderboards/
│   └── {leaderboardId}
├── notifications/
│   └── {notificationId}
└── reports/
    └── {reportId}
```

## Collection Schemas

### users

Primary collection for user data.

```typescript
interface User {
  // Document ID: Firebase Auth UID
  
  // Basic Info
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  phoneNumber?: string;
  dateOfBirth: Timestamp;
  isAgeVerified: boolean;
  
  // Gamification
  pirateRank: PirateRank;
  totalBerries: number;
  level: number;
  experiencePoints: number;
  
  // Stats
  totalCheckins: number;
  totalBarsVisited: number;
  totalRoutesCompleted: number;
  totalChallengesCompleted: number;
  
  // Settings (public)
  theme: 'strawhat' | 'marine' | 'whitebeard';
  
  // Social
  friendCount: number;
  crewId?: string;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLoginAt: Timestamp;
  isActive: boolean;
}

type PirateRank = 
  | 'Cabin Boy' 
  | 'Deckhand' 
  | 'Sailor' 
  | 'Navigator' 
  | 'First Mate' 
  | 'Captain' 
  | 'Super Rookie' 
  | 'Warlord' 
  | 'Yonko Commander' 
  | 'Yonko' 
  | 'Pirate King';
```

### users/{userId}/private/settings

Private user settings (only accessible by the user).

```typescript
interface UserSettings {
  notificationsEnabled: boolean;
  locationSharingEnabled: boolean;
  friendRequestsEnabled: boolean;
  
  // Push notification tokens
  pushTokens: string[];
  
  // Emergency contacts
  emergencyContacts: {
    name: string;
    phoneNumber: string;
    relationship?: string;
    isPrimary: boolean;
  }[];
}
```

### users/{userId}/badges/{badgeId}

Badges earned by the user.

```typescript
interface UserBadge {
  badgeId: string;
  earnedAt: Timestamp;
  sourceType?: string;
  sourceId?: string;
}
```

### bars

Bar/venue information.

```typescript
interface Bar {
  // Document ID: Auto-generated
  
  regionId: string;
  
  // Basic Info
  name: string;
  description?: string;
  address: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
  phoneNumber?: string;
  websiteUrl?: string;
  
  // Location
  location: GeoPoint;
  geofenceRadiusMeters: number;
  
  // One Piece Theming
  opName?: string;
  opDescription?: string;
  
  // Business
  averagePriceRange: '$' | '$$' | '$$$' | '$$$$';
  
  // Media
  imageUrl?: string;
  images: string[];
  
  // Stats
  averageRating: number;
  totalReviews: number;
  totalCheckins: number;
  berriesReward: number;
  
  // Hours
  hours: {
    [day: string]: {
      open: string;
      close: string;
      isClosed?: boolean;
    };
  };
  
  // Status
  isActive: boolean;
  isPartner: boolean;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### bars/{barId}/drinks/{drinkId}

Drinks available at a bar.

```typescript
interface BarDrink {
  name: string;
  description?: string;
  price?: number;
  opName?: string;
  isSignature: boolean;
  imageUrl?: string;
  isAvailable: boolean;
  createdAt: Timestamp;
}
```

### bars/{barId}/reviews/{reviewId}

Reviews for a bar.

```typescript
interface Review {
  userId: string;
  userDisplayName: string;
  userAvatarUrl?: string;
  
  rating: number; // 1-5
  title?: string;
  content?: string;
  photos: string[];
  
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### routes

Bar crawl routes.

```typescript
interface Route {
  // Document ID: Auto-generated
  
  regionId: string;
  creatorId: string;
  
  // Basic Info
  name: string;
  description?: string;
  
  // One Piece Theming
  opName?: string;
  opDescription?: string;
  
  // Route Details
  difficulty: 'Easy' | 'Normal' | 'Hard' | 'Legendary';
  estimatedDurationMinutes: number;
  totalDistanceKm: number;
  totalBars: number;
  
  // Rewards
  completionBerries: number;
  
  // Media
  imageUrl?: string;
  
  // Stats
  timesCompleted: number;
  averageRating: number;
  
  // Status
  isOfficial: boolean;
  isActive: boolean;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### routes/{routeId}/bars/{barOrderId}

Bars in a route, ordered.

```typescript
interface RouteBar {
  barId: string;
  sequenceOrder: number;
  isRequired: boolean;
  bonusBerries: number;
  recommendedArrivalTime?: string;
  timeLimitMinutes?: number;
}
```

### crews

Social groups/crews.

```typescript
interface Crew {
  // Document ID: Auto-generated
  
  name: string;
  description?: string;
  
  // One Piece Theming
  opName?: string;
  jollyRogerUrl?: string;
  
  // Captain
  captainId: string;
  captainDisplayName: string;
  
  // Stats
  totalMembers: number;
  totalBerries: number;
  totalRoutesCompleted: number;
  
  // Settings
  isPublic: boolean;
  maxMembers: number;
  
  // Status
  isActive: boolean;
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### crews/{crewId}/members/{memberId}

Crew membership.

```typescript
interface CrewMember {
  userId: string;
  displayName: string;
  avatarUrl?: string;
  role: 'Captain' | 'First Mate' | 'Officer' | 'Member';
  berriesContributed: number;
  joinedAt: Timestamp;
}
```

### regions

Geographic regions.

```typescript
interface Region {
  name: string;
  description?: string;
  imageUrl?: string;
  
  // Geographic bounds
  center: GeoPoint;
  radiusKm: number;
  
  // One Piece Theming
  seaName?: string;
  islandName?: string;
  
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### challenges

Challenges/achievements.

```typescript
interface Challenge {
  name: string;
  description: string;
  
  // One Piece Theming
  opName?: string;
  opDescription?: string;
  
  type: 'checkin_count' | 'route_completion' | 'social' | 'photo' | 'trivia' | 'scavenger_hunt' | 'special';
  difficulty: 'Easy' | 'Normal' | 'Hard' | 'Legendary';
  
  // Requirements (flexible structure)
  requirements: {
    type: string;
    target: number;
    [key: string]: any;
  };
  
  // Rewards
  berriesReward: number;
  experienceReward: number;
  badgeId?: string;
  
  // Time constraints
  isTimed: boolean;
  timeLimitMinutes?: number;
  
  // Availability
  startDate?: Timestamp;
  endDate?: Timestamp;
  isRepeatable: boolean;
  
  isActive: boolean;
  createdAt: Timestamp;
}
```

### badges

Badge definitions.

```typescript
interface Badge {
  name: string;
  description: string;
  
  // One Piece Theming
  opName?: string;
  
  // Visual
  iconUrl: string;
  color?: string;
  
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  
  // Stats
  totalEarned: number;
  
  isActive: boolean;
  createdAt: Timestamp;
}
```

### leaderboards

Leaderboard snapshots.

```typescript
interface Leaderboard {
  type: 'berries' | 'checkins' | 'routes' | 'challenges' | 'crew';
  period: 'weekly' | 'monthly' | 'all_time';
  regionId?: string;
  
  periodStart: Timestamp;
  periodEnd: Timestamp;
  
  rankings: {
    rank: number;
    userId: string;
    displayName: string;
    avatarUrl?: string;
    score: number;
    pirateRank?: string;
  }[];
  
  calculatedAt: Timestamp;
}
```

### notifications

User notifications.

```typescript
interface Notification {
  userId: string;
  
  type: 'checkin' | 'badge' | 'rank_up' | 'friend_request' | 'crew_invite' | 'challenge' | 'system' | 'promotion';
  title: string;
  body: string;
  data: {
    [key: string]: any;
  };
  
  isRead: boolean;
  
  createdAt: Timestamp;
  readAt?: Timestamp;
}
```

## Indexes

### Composite Indexes

```
// Users by rank and berries (for leaderboards)
users: pirateRank ASC, totalBerries DESC

// Bars by region and rating
bars: regionId ASC, averageRating DESC, isActive ASC

// Checkins by user and time
users/{userId}/checkins: checkedInAt DESC

// Notifications by user and read status
notifications: userId ASC, isRead ASC, createdAt DESC

// Leaderboards by type and period
leaderboards: type ASC, period ASC, periodEnd DESC
```

## Security Rules

See `firestore.rules` for detailed security rules. Key principles:

1. Users can only read/write their own private data
2. Public profiles are readable by authenticated users
3. Check-ins require location verification
4. Admin-only operations for content moderation
5. Rate limiting on write operations

## Data Migration Notes

When migrating from the PostgreSQL reference schema:

1. Denormalize user display info into related documents
2. Use subcollections for 1:many relationships
3. Store calculated stats in parent documents
4. Use Cloud Functions for complex aggregations
