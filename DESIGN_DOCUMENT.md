# Voice Learning Copilot - Design Document

## 1. Executive Summary

**Product Name:** DriveLearn - Voice Learning Copilot  
**Version:** 1.0 MVP  
**Last Updated:** January 2026

DriveLearn is a voice-first, conversational learning system designed for professionals and students to actively learn during their commute. The platform enables hands-free, structured learning with personalized progress tracking and performance-aware revision.

---

## 2. Problem Statement

Professionals and students spend significant time driving but cannot safely engage in active learning. Existing solutions (podcasts, audiobooks, generic voice assistants) are:
- Passive and non-interactive
- Do not track learning progress
- Provide no personalized feedback
- Lack structured learning paths

---

## 3. Solution Overview

A voice-first AI learning copilot that:
- Enables safe, voice-only learning during driving
- Provides structured learning (DSA, software architecture, exam prep)
- Tracks personalized progress with mastery scoring
- Adapts difficulty based on performance history
- Offers conversational, performance-aware revision

**Tagline:** "Turn commute time into confident mastery."

---

## 4. Target Users

### Primary Users
- **Software Engineers**: DSA practice, System Design, Interview Prep
- **CS Students**: Final-year students preparing for placements

### Secondary Users (Post-MVP)
- Competitive exam aspirants
- Language learners
- Working professionals upskilling

---

## 5. Core Features (MVP)

### 5.1 Voice-Only Interaction
- Push-to-talk activation (web simulation)
- Interruptible responses
- Short, driving-safe responses (30-90 seconds)
- Visual feedback for voice states (Listening, Thinking, Speaking)

### 5.2 Learning Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| **Explain** | Structured topic explanation | First-time learning |
| **Hint** | Step-by-step guided hints | Problem-solving assistance |
| **Quiz** | Verbal Q&A with evaluation | Knowledge testing |
| **Revise** | Short recap based on history | Spaced repetition |
| **Challenge** | Higher difficulty questions | Mastery building |

### 5.3 Topic Library (MVP Scope)

**DSA Topics:**
1. Arrays - Fundamentals, operations, common patterns
2. Binary Search - Algorithm, variations, applications
3. Recursion - Base cases, recursive thinking, call stack
4. Sorting - Algorithms comparison, complexity analysis
5. Linked Lists - Types, operations, pointer manipulation

Each topic includes:
- Structured explanation content
- Common mistakes to avoid
- Quiz questions bank
- Hint ladders for problem-solving

### 5.4 Progress Tracking

**Tracked Data:**
- Topics attempted and completion status
- Attempts count per topic
- Correctness score per session
- Weak areas identification
- Last interaction timestamp
- Session duration

### 5.5 Mastery Scoring System

Each topic receives a mastery score (0-100%) calculated from:
- **Correctness Rate** (40%): Accuracy of quiz responses
- **Consistency** (25%): Regular practice frequency
- **Independence** (20%): Fewer hints requested
- **Retention** (15%): Performance over time gaps

**Mastery Levels:**
- 0-25%: Beginner (Red indicator)
- 26-50%: Learning (Orange indicator)
- 51-75%: Proficient (Yellow indicator)
- 76-100%: Mastered (Green indicator)

---

## 6. User Experience Design

### 6.1 Navigation Structure

**Bottom Navigation (3 tabs):**
1. **Learn** - Primary voice interaction interface
2. **Progress** - Dashboard with stats and mastery
3. **Topics** - Content library with all topics

### 6.2 Screen Layouts

#### Home/Voice Screen
```
┌─────────────────────────────┐
│  Current Topic + Mode       │ ← Top section
├─────────────────────────────┤
│                             │
│    [Voice Waveform]         │ ← Center focus
│    Status: Listening...     │
│                             │
├─────────────────────────────┤
│  Quick Actions: Repeat|Next │ ← Action chips
├─────────────────────────────┤
│     [Push to Talk FAB]      │ ← Bottom center
└─────────────────────────────┘
```

#### Progress Dashboard
```
┌─────────────────────────────┐
│  Overall Stats              │
│  [Streak] [Topics] [Avg]    │
├─────────────────────────────┤
│  Topic Mastery Grid         │
│  ┌─────┐ ┌─────┐           │
│  │ 75% │ │ 45% │           │
│  │Array│ │B.Src│           │
│  └─────┘ └─────┘           │
└─────────────────────────────┘
```

#### Topic Library
```
┌─────────────────────────────┐
│  [🔍 Search Topics...]      │
├─────────────────────────────┤
│  Category: Data Structures  │
│  ┌─────────────────────────┐│
│  │ Arrays        [Start]   ││
│  │ Est: 15 min   Beginner  ││
│  └─────────────────────────┘│
└─────────────────────────────┘
```

---

## 7. Technical Architecture

### 7.1 Data Models

#### User
```typescript
{
  id: string
  username: string
  skillLevel: 'beginner' | 'intermediate' | 'advanced'
  focusArea: string
  createdAt: timestamp
}
```

#### Topic
```typescript
{
  id: string
  name: string
  category: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedMinutes: number
  content: {
    explanation: string
    commonMistakes: string[]
    keyPoints: string[]
  }
}
```

#### LearningSession
```typescript
{
  id: string
  userId: string
  topicId: string
  mode: 'explain' | 'hint' | 'quiz' | 'revise' | 'challenge'
  startedAt: timestamp
  endedAt: timestamp
  duration: number
  hintsUsed: number
  questionsAttempted: number
  correctAnswers: number
}
```

#### UserProgress
```typescript
{
  id: string
  userId: string
  topicId: string
  masteryScore: number (0-100)
  totalAttempts: number
  totalCorrect: number
  totalHints: number
  weakAreas: string[]
  lastSessionAt: timestamp
  status: 'not_started' | 'in_progress' | 'mastered'
}
```

### 7.2 API Endpoints

```
GET    /api/topics              - List all topics
GET    /api/topics/:id          - Get topic details
GET    /api/progress            - Get user's progress for all topics
GET    /api/progress/:topicId   - Get progress for specific topic
POST   /api/sessions            - Start a learning session
PATCH  /api/sessions/:id        - Update session (end, add response)
GET    /api/sessions/history    - Get session history
GET    /api/stats               - Get overall learning statistics
```

---

## 8. Content Structure

### DSA Topic Content Example: Binary Search

**Explanation:**
"Binary Search is an efficient algorithm for finding an item in a sorted list. It works by repeatedly dividing the search interval in half..."

**Common Mistakes:**
1. Forgetting to check if array is sorted
2. Integer overflow in mid calculation
3. Off-by-one errors in boundary conditions

**Quiz Questions:**
1. "What is the time complexity of binary search?"
2. "When would binary search fail?"
3. "How do you find the first occurrence using binary search?"

**Hint Ladder:**
1. "Think about which half of the array contains your target"
2. "Compare the middle element with your target"
3. "If target is smaller, search left; if larger, search right"

---

## 9. Success Metrics

### MVP Targets
- Average session duration ≥ 10 minutes
- ≥ 3 learning sessions per week per active user
- ≥ 60% user return within 7 days
- ≥ 70% of users complete at least 1 topic

### Quality Metrics
- Response latency < 2 seconds
- 99% availability
- Zero hallucinated answers (RAG-based)

---

## 10. MVP Definition of Done

✅ User can complete 1 topic fully via voice simulation  
✅ App remembers past performance  
✅ App adapts difficulty based on mastery  
✅ App runs with minimal screen interaction  
✅ All responses are accurate (no hallucinations)  
✅ Beautiful, accessible UI following design guidelines  

---

## 11. Future Roadmap (Post-MVP)

### Phase 2
- Android Auto integration
- CarPlay support
- Real speech-to-text integration

### Phase 3
- Offline mode
- Multi-language support
- Custom topic creation

### Phase 4
- Music & singing modules
- Exam syllabus packs
- Social/competitive features

---

## 12. Risk Mitigation

| Risk | Mitigation Strategy |
|------|---------------------|
| Voice misinterpretation | Confirmation prompts, visual feedback |
| Content accuracy | Curated content, no generative answers for MVP |
| Cognitive overload | Short responses, interruptible design |
| Accessibility | High contrast, large touch targets, keyboard navigation |

---

## 13. Design Principles

1. **Safety First**: Large touch targets, high contrast, minimal visual complexity
2. **Voice-Forward**: UI supports voice interaction, doesn't replace it
3. **Progress Clarity**: Learning mastery always visible at a glance
4. **Calm Interface**: Reduced motion, clear hierarchy, focused attention

---

*Document maintained by DriveLearn Product Team*
