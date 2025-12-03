# Log Pose Bar Crawl App 🧭🍺

Navigate Your Bar Crawl Adventure - A One Piece-themed bar crawl application with navigation, gamification, social features, and scavenger hunt mechanics.

## 🏴‍☠️ Overview

Log Pose brings the spirit of One Piece to your nightlife adventures. Use the iconic Log Pose compass to navigate between bars, earn berries (our in-app currency), level up your pirate rank, and conquer bar crawl routes with your crew!

## ✨ Features

### 🧭 Log Pose Navigation
- Real compass using device magnetometer
- Points to your next bar destination
- Distance and ETA tracking
- Geofence-based check-ins

### 🎮 Gamification
- Earn berries for check-ins
- Progress through pirate ranks (Cabin Boy → Pirate King)
- Unlock badges and achievements
- Complete challenges and scavenger hunts

### 👥 Social Features
- Form crews with friends
- Plan group bar crawls
- Share activity feed
- Crew leaderboards

### 🗺️ Routes
- Curated bar crawl routes
- Difficulty levels (Easy to Legendary)
- Timed challenges
- Route completion rewards

### 🔒 Safety First
- Age verification (21+)
- Emergency contacts
- Safe ride home integration
- Responsible drinking reminders

## 🛠️ Tech Stack

### Frontend
- **React Native** with **Expo**
- **TypeScript** for type safety
- **Expo Router** for navigation
- **Zustand** for state management
- **React Native Reanimated** for animations
- **React Native Maps** for mapping
- **Lottie** for animations

### Backend
- **Firebase**
  - Authentication
  - Cloud Firestore
  - Cloud Functions
  - Cloud Storage
  - Firebase Analytics

## 📁 Project Structure

```
log-pose-app/
├── app/                    # React Native Expo app
│   ├── src/
│   │   ├── app/           # Expo Router screens
│   │   ├── components/    # Reusable components
│   │   │   ├── navigation/    # LogPose compass
│   │   │   ├── gamification/  # Bounty posters, berries
│   │   │   ├── checkin/       # Check-in UI
│   │   │   └── common/        # Buttons, cards, etc.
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
│   │   ├── auth/          # Auth triggers
│   │   ├── checkins/      # Check-in processing
│   │   ├── leaderboards/  # Ranking updates
│   │   └── notifications/ # Push notifications
│   └── package.json
├── docs/                   # Documentation
│   ├── ARCHITECTURE.md
│   ├── SETUP.md
│   ├── CONTRIBUTING.md
│   ├── API.md
│   └── database/
│       ├── schema.sql
│       └── firestore-schema.md
└── .github/               # GitHub templates and workflows
    ├── ISSUE_TEMPLATE/
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- Firebase CLI
- Xcode (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository
```bash
git clone https://github.com/BigDeckClub/log-pose-app.git
cd log-pose-app
```

2. Install dependencies
```bash
# App dependencies
cd app
npm install

# Functions dependencies
cd ../functions
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your Firebase config
```

4. Start the development server
```bash
cd app
npx expo start
```

For detailed setup instructions, see [docs/SETUP.md](./docs/SETUP.md).

## 🎨 Themes

Choose your pirate allegiance:

| Theme | Description |
|-------|-------------|
| 🔴 **Straw Hat** | Red and straw yellow, inspired by Luffy |
| 🔵 **Marine** | Navy blue and gold for justice lovers |
| 🟣 **Whitebeard** | Purple and gold for the legendary crew |

## 🏆 Pirate Ranks

Progress through the ranks as you earn berries:

| Rank | Berries Required |
|------|-----------------|
| Cabin Boy | 0 |
| Deckhand | 500 |
| Sailor | 1,500 |
| Navigator | 3,500 |
| First Mate | 7,500 |
| Captain | 15,000 |
| Super Rookie | 35,000 |
| Warlord | 75,000 |
| Yonko Commander | 150,000 |
| Yonko | 350,000 |
| Pirate King | 1,000,000 |

## 🤝 Contributing

We welcome contributions! Please see [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the Log Pose from One Piece by Eiichiro Oda
- Thanks to all contributors and bar crawl enthusiasts

---

**Set sail on the Grand Line of nightlife!** 🏴‍☠️
