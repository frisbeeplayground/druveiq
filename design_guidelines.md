# DriveLearn - Design Guidelines

## Design Approach
**System Selected:** Material Design 3 (Material You) + Custom Voice-First Patterns  
**Rationale:** Mobile web app requiring vibrant, engaging aesthetics while maintaining driving safety. Material You's dynamic color system and adaptive components provide the colorful, playful foundation needed for diverse learning content.

**Design Principles:**
1. **Safety First:** Large touch targets (56px minimum), high contrast, minimal cognitive load
2. **Voice-Forward:** UI supports but doesn't compete with voice interaction
3. **Vibrant Learning:** Colorful, energetic design makes learning exciting
4. **Content Flexibility:** Supports any subject matter through adaptable categories

---

## Typography

**Font Family:** Roboto (primary) + Roboto Mono (stats/code)

**Hierarchy:**
- Display: Roboto Bold, 32-40px (lesson titles, main headings)
- Headlines: Roboto Medium, 24-28px (section titles, topic names)
- Body: Roboto Regular, 18-20px (explanations, content - larger for readability)
- Captions: Roboto Regular, 14-16px (timestamps, metadata)
- Stats: Roboto Mono Bold, 28-36px (progress scores, streaks)

---

## Layout System

**Spacing Units:** 8px, 16px, 24px, 32px (4px grid system)  
**Standard Padding:** 24px horizontal, 32px vertical for main content  
**Touch Targets:** 56px minimum height, 16px minimum spacing between interactive elements  
**Container:** Full width with 16-24px horizontal padding (mobile-first)

---

## Component Library

### Core Components

**1. Voice Session Interface**
- Animated waveform visualization (full-width, prominent)
- Current lesson display with category badge
- Mode indicator: "Learning" / "Quiz" / "Review"
- Large circular push-to-talk FAB (80px, bottom center)
- Live transcription area with gradient background
- Quick action chips: "Repeat", "Explain More", "Quiz Me", "Skip"

**2. Content Upload Hub**
- Three upload cards in vertical stack:
  - "Upload PDF" (document icon, gradient background)
  - "Add Link" (link icon, different gradient)
  - "Paste Text" (text icon, third gradient)
- Each card: 120px height, large touch area, preview of last upload
- Progress indicator during processing

**3. Lesson Plan Dashboard**
- Hero stats card: Total lessons, hours learned, current streak
- Subject category pills (horizontal scroll): Color-coded by topic
- Lesson cards (grid, 2 columns):
  - Gradient background per category
  - Subject name + source indicator (PDF/Link/Text icon)
  - Progress ring (0-100%)
  - Estimated time remaining
  - "Continue Learning" button

**4. Progress Tracking**
- Weekly heatmap calendar (color intensity shows activity)
- Circular mastery rings per subject
- Skill breakdown: Colorful horizontal bar charts
- Achievement badges with gradient backgrounds
- Learning streak flame counter (prominent)

**5. Category Cards**
- Bold gradient backgrounds (different per category)
- Subject icon (large, white)
- Topic count badge
- Last accessed timestamp
- Subtle colorful shadow (8px blur)

### Navigation
- Bottom navigation (3 tabs, colorful icons):
  - Learn (microphone icon)
  - Library (book icon)
  - Progress (chart icon)
- Top app bar: Context title + hamburger menu (settings, profile)

### Buttons & Controls
- Primary CTA: Gradient background, 56px height, rounded corners (16px)
- Secondary: Outlined with gradient border
- FAB: Solid with subtle gradient, 80px diameter
- Switches: Material 3 style with colorful track
- Sliders: Gradient track for difficulty/speed settings

### Voice Feedback Elements
- Listening: Pulsing gradient ring animation
- Processing: Rotating colorful dots
- Speaking: Animated waveform with gradient fill
- Status chips: Gradient backgrounds with white text

---

## Screen Layouts

**Home/Voice Screen:**
- Top third: Current lesson info + gradient category badge
- Middle: Large waveform visualization (gradient fill)
- Bottom: FAB + horizontal chip bar for quick actions
- Sticky bottom nav

**Library Screen:**
- Search bar (top, gradient underline on focus)
- "Add Content" button (prominent, gradient)
- Category filter pills (horizontal scroll, colorful)
- Lesson cards in scrollable grid (2 columns)
- Empty state: Playful illustration + "Upload Your First Lesson" CTA

**Progress Dashboard:**
- Hero stats card (gradient background, white text)
- Segmented control: Week/Month/All Time
- Subject mastery rings (colorful, 3-4 visible)
- Recent sessions timeline (color-coded dots)
- Achievement gallery

**Active Session Screen:**
- Minimal UI (full focus on voice)
- Gradient background (subtle, doesn't compete)
- Only transcription + waveform visible
- "Stop Session" button (top right, 56px, high contrast)

---

## Animations

**Strategic Use:**
- Waveform: Smooth amplitude animation (200ms ease)
- Progress rings: Fill animation on load (600ms ease-out)
- Gradient buttons: Subtle shift on press (300ms)
- Card entry: Gentle fade-in (400ms)
- Category pills: Horizontal scroll momentum
**NO** distracting or complex motion - safety remains priority

---

## Images

**Hero Images:** Not applicable - utility-focused mobile web app

**Illustrations:**
- Empty states: Colorful line art (library with no content, completed all lessons)
- Onboarding: 3 screens showing upload→learn→master flow
- Achievement badges: Flat colorful icons

**Icons:** Material Icons via CDN for all UI elements

---

## Key Design Decisions

1. **Vibrant gradient system** throughout for energy and engagement
2. **Category color-coding** makes content types instantly recognizable
3. **Large, colorful touch targets** (56px+) for driving safety
4. **Generous whitespace** (24-32px) between interactive elements
5. **Bold gradient buttons** signal primary actions
6. **Colorful progress indicators** make achievement visible and rewarding
7. **Card-based layout** with subtle colorful shadows (4-8px blur)
8. **Dark mode** uses rich deep backgrounds with same vibrant accent system
9. **High contrast text** (white on gradients, dark on light) for glance-ability

This creates an energetic, modern interface that makes learning feel exciting while maintaining the voice-first, safety-conscious interaction model essential for hands-free use.