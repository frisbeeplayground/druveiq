# Voice Learning Copilot - Design Guidelines

## Design Approach
**System Selected:** Material Design 3 + Custom Voice-Centric Patterns  
**Rationale:** Android-native app requiring clarity, accessibility, and minimal cognitive load for driving safety. Material's elevation system and adaptive components work well for layered information display.

**Design Principles:**
1. **Safety First:** Large touch targets, high contrast, minimal visual complexity
2. **Voice-Forward:** UI supports voice interaction, not replaces it
3. **Progress Clarity:** Learning mastery always visible
4. **Calm Interface:** Reduced motion, clear hierarchy

---

## Typography

**Font Family:** Roboto (system default) + Roboto Mono (code/stats)

**Hierarchy:**
- Headlines: Roboto Medium, 28-32px (topic names, main headings)
- Subheads: Roboto Regular, 20-24px (section titles)
- Body: Roboto Regular, 16-18px (explanations, content)
- Captions: Roboto Regular, 14px (timestamps, meta info)
- Stats/Scores: Roboto Mono Bold, 24-36px (mastery scores, streaks)

---

## Layout System

**Spacing Units:** Consistent 4px grid - use multiples of 4, 8, 16, 24, 32  
**Primary Units:** 8px, 16px, 24px for most spacing  
**Generous padding:** 24-32px for main content areas

**Container Widths:**
- Mobile: Full width with 16px horizontal padding
- Content max-width: None (mobile-first)

---

## Component Library

### Core Components

**1. Voice Session Card (Primary Interface)**
- Large waveform visualization (animated during speech)
- Current topic display (top)
- Mode indicator badge (Explain/Quiz/Hint)
- Push-to-talk button: 80px circular FAB, bottom center
- Transcription display area (real-time text feedback)
- Quick action chips: "Repeat", "Next", "Quiz Me"

**2. Progress Dashboard**
- Mastery score rings (circular progress indicators, 0-100%)
- Topic cards with:
  - Topic name + icon
  - Mastery percentage
  - Last attempted date
  - Weak areas tag
- Grid layout: 2 columns on mobile

**3. Learning History Timeline**
- Chronological list with:
  - Session date/time
  - Topic covered
  - Duration badge
  - Performance indicator (color-coded dot)
- Expandable detail view

**4. Topic Cards**
- Card elevation: 2dp
- Left accent border (4px) indicating difficulty
- Content: Topic name, description, estimated time
- Status badge: "Not Started" / "In Progress" / "Mastered"

### Navigation
- Bottom navigation bar (3 tabs):
  - Learn (home/voice interface)
  - Progress (dashboard)
  - Topics (content library)
- Top app bar: minimal, shows current context only

### Forms & Controls
- Large buttons: 56px height minimum (driving-safe touch targets)
- Switches for settings: Material 3 switches
- Difficulty selector: Segmented button group

### Voice Feedback
- Listening indicator: Pulsing animation (subtle)
- Speaking indicator: Waveform bars
- Status chips: "Listening...", "Thinking...", "Speaking..."

### Data Display
- Streak counter: Large number with flame icon
- Weekly heatmap: Calendar grid with mastery intensity
- Skill breakdown: Horizontal bar charts

---

## Animations

**Minimal approach - safety first:**
- Voice waveform: Gentle amplitude animation (200ms ease)
- Progress rings: Fill animation on load (500ms ease-out)
- Card entry: Subtle fade-in only (300ms)
- NO complex transitions or distracting motion

---

## Images

**No hero images needed** - this is a utility app focused on functionality.

**Icon Usage:**
- Material Icons for all UI elements via Google Fonts
- Topic icons: Simple, monochromatic glyphs
- Achievement badges: Flat illustrated icons

**Illustrations (minimal):**
- Empty states: Simple line illustrations (progress screen when no data)
- Onboarding: 3 screens with minimal spot illustrations showing voice interaction

---

## Screen-Specific Layouts

**Home/Voice Screen:**
- Top 1/3: Current topic + mode
- Middle: Voice visualization (large, prominent)
- Bottom: Push-to-talk FAB + quick actions

**Progress Dashboard:**
- Top: Overall stats (streak, total topics, avg mastery)
- Scrollable grid: Topic mastery cards
- Bottom nav always visible

**Topic Library:**
- Search bar at top
- Categorized sections (Arrays, Recursion, etc.)
- Topic cards in vertical list

**Session Active Screen:**
- Minimal UI - full focus on voice
- Only transcription + waveform visible
- Emergency "Stop" button (top right corner)

---

## Key Design Decisions

1. **Large touch targets throughout** (56px minimum) for driving scenarios
2. **High contrast text** (WCAG AAA) for glance-ability
3. **Persistent bottom navigation** for quick mode switching
4. **Circular progress indicators** for mastery (intuitive 0-100% visualization)
5. **Monochromatic icons** to reduce visual noise
6. **Generous whitespace** between interactive elements (16px minimum)

This creates a focused, safety-conscious interface that supports but doesn't compete with the voice-first experience.