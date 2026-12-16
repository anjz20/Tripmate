# TripMate AI — Mobile App & Backend

TripMate AI is an AI-powered travel companion mobile application designed with a **Warm Editorial Travel** aesthetic (Deep Forest Green, Soft Sage, Muted Terracotta, Warm Ivory).

Built with **React Native CLI (TypeScript)** for the frontend and **Node.js + Express (TypeScript)** for the backend.

---

## 📁 Repository Structure

```
Tripmate/
├── backend/                  # Node.js + Express + TypeScript API server
│   ├── src/
│   │   ├── controllers/      # Auth, Places, TripPlanner, Itinerary, Chatbot, Community
│   │   ├── data/             # Rich curated datasets (Cuttack & Odisha)
│   │   ├── routes/           # RESTful API route definitions
│   │   ├── types/            # Shared TypeScript domain models & DTOs
│   │   └── server.ts         # Express app entrypoint with CORS & healthcheck
│   ├── dist/                 # Compiled JavaScript
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                 # React Native CLI (TypeScript) mobile application
│   ├── android/              # Native Android project configuration
│   ├── ios/                  # Native iOS project configuration
│   ├── src/
│   │   ├── components/       # Reusable UI components (AppHeader, BottomNav, PlaceCard, etc.)
│   │   ├── navigation/       # AppNavigator with screen switcher & history
│   │   ├── screens/          # All 10 Stitch Design UI screens
│   │   ├── services/         # API service client with automatic offline fallbacks
│   │   ├── theme/            # Design tokens (Colors, Typography, Spacing)
│   │   └── types/            # Frontend interfaces and navigation types
│   ├── App.tsx               # Root component with SafeAreaProvider & AppNavigator
│   ├── index.js              # React Native entry point
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

---

## 🎨 Implemented Screens (Stitch Design Project `11374615047446111290`)

1. **Splash Screen** (`SplashScreen.tsx`): Editorial hero background, brand logo, tagline, and "Get Started" CTA.
2. **Login Screen** (`LoginScreen.tsx`): Clean warm-ivory authentication form, social login buttons (Google & Apple), forgot password link.
3. **Sign Up Screen** (`SignUpScreen.tsx`): New user registration with terms acceptance and validation.
4. **Forgot Password Screen** (`ForgotPasswordScreen.tsx`): Reset link sender and 4-digit verification code input.
5. **Home Screen** (`HomeScreen.tsx`): Discover Cuttack with weather badge, mood filter chips (Heritage, Nature, Foodie, Artisan), featured place hero card, and quick AI planner banner.
6. **Place Details Screen** (`PlaceDetailsScreen.tsx`): Hero imagery, opening hours, ticket pricing, audio guide banner, interactive tabs (Overview, History, Reviews), and "Add to Itinerary" / "Navigate" actions.
7. **AI Trip Planner Screen** (`AITripPlannerScreen.tsx`): Interactive setup wizard for destination, duration (days), pace (Relaxed / Balanced / Fast), travel style tags, and budget slider.
8. **Generated Itinerary Screen** (`ItineraryScreen.tsx`): Interactive day-by-day timeline with time slots, stops, budget overview breakdown, and "Swap Stop" / "Export PDF" actions.
9. **AI Travel Concierge Chatbot** (`ChatbotScreen.tsx`): Conversational travel assistant with quick suggestion chips, rich place recommendation cards, and inline actions.
10. **Community Screen** (`CommunityScreen.tsx`): Local travel secrets, traveler discovery cards, like/bookmark counters, and a share modal.

> 💡 **Quick Screen Switcher**: Tap the **❖** icon in the top header on any screen to switch instantly to any of the 10 screens for rapid testing and review.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js >= 18 (Node 22 recommended)
- Java 17 (for Android build)
- Android Studio & Android SDK (for Android emulator/device)
- CocoaPods & Xcode (for iOS on macOS)

---

### 2. Run the Backend API Server

```bash
cd backend
npm install
npm run dev
```

The backend starts at `http://localhost:5000`:
- Health check: `http://localhost:5000/health`
- Places API: `http://localhost:5000/api/places`
- Trip Planner: `http://localhost:5000/api/planner/generate`
- Community: `http://localhost:5000/api/community`
- Chatbot: `http://localhost:5000/api/chatbot/message`

---

### 3. Run the Frontend Mobile App

```bash
cd frontend
npm install

# Start Metro Bundler
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios
```

*Note: The frontend includes intelligent offline fallback data in `frontend/src/services/api.ts` — even if the backend is not running, all 10 screens function seamlessly with realistic mock data.*
