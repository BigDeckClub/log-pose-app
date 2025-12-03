# API Documentation

## Overview

The Log Pose Bar Crawl App uses Firebase as its backend. This document outlines the API structure and endpoints.

## Authentication

All API requests require Firebase Authentication. Include the Firebase ID token in requests:

```typescript
const token = await firebase.auth().currentUser?.getIdToken();
```

## Cloud Functions

### Authentication Triggers

#### `onUserCreate`
Triggered when a new user registers.

**Trigger**: `auth.user().onCreate()`

**Actions**:
- Creates user profile in Firestore
- Initializes user stats (berries, rank, etc.)
- Sends welcome notification

### Check-in Functions

#### `verifyCheckin`
Verifies a user check-in at a bar location.

**Endpoint**: `POST /checkins/verify`

**Request Body**:
```json
{
  "barId": "string",
  "latitude": "number",
  "longitude": "number",
  "timestamp": "string (ISO 8601)"
}
```

**Response**:
```json
{
  "success": true,
  "checkinId": "string",
  "berries": "number",
  "bonuses": ["string"]
}
```

**Error Codes**:
- `400` - Invalid request data
- `401` - Unauthorized
- `403` - Location verification failed
- `404` - Bar not found
- `429` - Rate limited (too many check-ins)

#### `processRewards`
Processes rewards after a verified check-in.

**Trigger**: Firestore `onCreate` on `checkins` collection

**Actions**:
- Calculates berries earned
- Updates user stats
- Checks for badge unlocks
- Updates leaderboards

### Leaderboard Functions

#### `updateRankings`
Updates leaderboard rankings.

**Trigger**: Scheduled (hourly)

**Actions**:
- Calculates weekly rankings
- Calculates monthly rankings
- Updates all-time rankings

### Notification Functions

#### `sendNotification`
Sends push notifications to users.

**Endpoint**: `POST /notifications/send`

**Request Body**:
```json
{
  "userId": "string",
  "title": "string",
  "body": "string",
  "data": {}
}
```

## Firestore Collections

See [firestore-schema.md](./database/firestore-schema.md) for detailed collection structures.

### Common Query Patterns

#### Get User Profile
```typescript
const userDoc = await firestore()
  .collection('users')
  .doc(userId)
  .get();
```

#### Get Nearby Bars
```typescript
const bars = await firestore()
  .collection('bars')
  .where('region', '==', regionId)
  .where('isActive', '==', true)
  .get();
```

#### Get User's Active Route
```typescript
const progress = await firestore()
  .collection('userRouteProgress')
  .where('userId', '==', userId)
  .where('status', '==', 'in_progress')
  .get();
```

#### Get Check-in History
```typescript
const checkins = await firestore()
  .collection('checkins')
  .where('userId', '==', userId)
  .orderBy('timestamp', 'desc')
  .limit(20)
  .get();
```

## Rate Limiting

| Endpoint | Limit |
|----------|-------|
| Check-in | 1 per bar per 4 hours |
| Location updates | 1 per second |
| Leaderboard fetch | 10 per minute |

## Error Handling

All errors follow this format:

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "details": {}
  }
}
```

### Common Error Codes

| Code | Description |
|------|-------------|
| `AUTH_REQUIRED` | Authentication required |
| `INVALID_REQUEST` | Invalid request parameters |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMITED` | Too many requests |
| `SERVER_ERROR` | Internal server error |

## Webhooks

### Bar Partner Webhooks

Partners can receive webhooks for:
- New check-ins at their bar
- Reviews and ratings
- Special event participation

**Webhook Payload**:
```json
{
  "event": "checkin.created",
  "timestamp": "ISO 8601",
  "data": {
    "barId": "string",
    "userId": "string (anonymized)",
    "timestamp": "string"
  }
}
```

## SDK Usage

### React Native / Expo

```typescript
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

const db = getFirestore();

// Example: Get active routes
const routesRef = collection(db, 'routes');
const q = query(routesRef, where('isActive', '==', true));
const snapshot = await getDocs(q);
```

## Changelog

### v1.0.0
- Initial API release
- Authentication endpoints
- Check-in system
- Leaderboard functions
