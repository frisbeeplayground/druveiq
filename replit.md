# DriveLearn - Voice Learning Copilot

## Overview
DriveLearn is a voice-first, conversational learning system designed for professionals and students to actively learn during their commute. The platform enables hands-free, structured learning with personalized progress tracking and performance-aware revision.

**Tagline:** "Turn commute time into confident mastery."

## Project Structure
```
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── ui/           # Shadcn UI components
│   │   │   ├── theme-provider.tsx
│   │   │   ├── theme-toggle.tsx
│   │   │   ├── bottom-navigation.tsx
│   │   │   ├── voice-waveform.tsx
│   │   │   ├── mastery-ring.tsx
│   │   │   ├── mode-badge.tsx
│   │   │   ├── topic-card.tsx
│   │   │   ├── stats-card.tsx
│   │   │   ├── session-history.tsx
│   │   │   └── quick-actions.tsx
│   │   ├── pages/            # Page components
│   │   │   ├── learn.tsx     # Voice session interface
│   │   │   ├── progress.tsx  # Progress dashboard
│   │   │   └── topics.tsx    # Topic library
│   │   ├── lib/              # Utilities
│   │   ├── hooks/            # Custom hooks
│   │   ├── App.tsx           # Main app component
│   │   ├── main.tsx          # Entry point
│   │   └── index.css         # Global styles
│   └── index.html
├── server/                    # Backend Express server
│   ├── routes.ts             # API endpoints
│   ├── storage.ts            # In-memory storage with DSA topics
│   ├── index.ts              # Server entry point
│   └── vite.ts               # Vite middleware
├── shared/                    # Shared types
│   └── schema.ts             # Data models and Zod schemas
├── design_guidelines.md       # UI/UX design guidelines
├── DESIGN_DOCUMENT.md         # Full product documentation
└── tailwind.config.ts         # Tailwind configuration
```

## Core Features
1. **Voice Learning Session** - Simulated voice interaction with push-to-talk
2. **Learning Modes** - Explain, Hint, Quiz, Revise, Challenge
3. **Topic Library** - 5 DSA topics with detailed content
4. **Progress Tracking** - Mastery scores, session history, streaks
5. **Dark Mode** - Full theme support

## Tech Stack
- **Frontend:** React 18, Wouter, TanStack Query, Tailwind CSS, Shadcn UI
- **Backend:** Express.js, in-memory storage
- **Types:** TypeScript, Zod validation, Drizzle schemas

## API Endpoints
- `GET /api/topics` - List all topics
- `GET /api/topics/:id` - Get topic details
- `GET /api/progress` - Get all user progress
- `GET /api/progress/:topicId` - Get progress for topic
- `POST /api/sessions` - Start learning session
- `PATCH /api/sessions/:id` - Update session
- `GET /api/sessions/history` - Get session history
- `GET /api/stats` - Get user statistics

## Running the Application
The application runs on port 5000 with Express serving both API and frontend via Vite.

## DSA Topics Included
1. Arrays (Easy) - 15 min
2. Binary Search (Medium) - 20 min
3. Recursion (Medium) - 25 min
4. Sorting Algorithms (Medium) - 30 min
5. Linked Lists (Easy) - 20 min

Each topic includes explanations, common mistakes, key points, and quiz questions with hints.
