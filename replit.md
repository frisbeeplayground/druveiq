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
│   │   │   ├── library.tsx   # Content library (topics + user content)
│   │   │   ├── add-content.tsx # Add new content (PDF/Link/Text)
│   │   │   └── progress.tsx  # Progress dashboard
│   │   ├── lib/              # Utilities
│   │   ├── hooks/            # Custom hooks
│   │   ├── App.tsx           # Main app component
│   │   ├── main.tsx          # Entry point
│   │   └── index.css         # Global styles with gradient utilities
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
3. **Content Library** - Pre-defined DSA topics + user-generated content
4. **User Content Upload** - Support for PDFs, links, and pasted text
5. **Progress Tracking** - Mastery scores, session history, streaks
6. **Dark Mode** - Full theme support
7. **Material You Design** - Vibrant colorful gradients throughout UI

## Tech Stack
- **Frontend:** React 18, Wouter, TanStack Query, Tailwind CSS, Shadcn UI
- **Backend:** Express.js, in-memory storage
- **Types:** TypeScript, Zod validation, Drizzle schemas

## API Endpoints
- `GET /api/topics` - List all pre-defined topics
- `GET /api/topics/:id` - Get topic details
- `GET /api/content` - List all user-generated content
- `POST /api/content` - Create new user content
- `DELETE /api/content/:id` - Delete user content
- `GET /api/progress` - Get all user progress
- `GET /api/progress/:topicId` - Get progress for topic
- `POST /api/sessions` - Start learning session
- `PATCH /api/sessions/:id` - Update session
- `GET /api/sessions/history` - Get session history
- `GET /api/stats` - Get user statistics

## Navigation
4-tab bottom navigation:
- **Learn** (/) - Voice session start page
- **Library** (/library) - Browse all topics and user content
- **Add** (/add) - Upload new content
- **Progress** (/progress) - View learning stats

## Design System
Vibrant Material You color scheme with gradient utilities:
- Primary: Purple/Indigo gradient
- Coral: Orange/Red gradient  
- Teal: Cyan/Green gradient
- Amber: Yellow/Orange gradient
- Pink: Pink/Magenta gradient

Gradient CSS classes: `gradient-primary`, `gradient-coral`, `gradient-teal`, `gradient-amber`, `gradient-pink`, `gradient-text`

## Learning Topics Included

### Data Structures
1. Arrays (Easy) - 15 min
2. Binary Search (Medium) - 20 min  
3. Linked Lists (Easy) - 20 min
4. Hash Tables (Medium) - 25 min
5. Trees and Graphs (Hard) - 35 min

### Algorithms
1. Binary Search (Medium) - 20 min
2. Recursion (Medium) - 25 min
3. Sorting Algorithms (Medium) - 30 min

### DBMS
1. Database Normalization (Medium) - 30 min
2. Database Indexing & Query Optimization (Hard) - 35 min

### Design Patterns
1. Creational Design Patterns (Medium) - 30 min
2. Behavioral Design Patterns (Hard) - 35 min

### System Design
1. URL Shortener (Hard) - 40 min
2. Rate Limiter (Hard) - 35 min

Each topic includes:
- Detailed explanations and key concepts
- Common mistakes to avoid
- DESIGN PROBLEMS: Real-world scenarios for hands-on practice
- COUNTER QUESTIONS: Challenge assumptions and deepen understanding
- Hints and step-by-step guidance
