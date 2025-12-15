# Japanese Quiz Generation System - Complete Specification for Antigravity IDE

## Table of Contents
1. [Project Overview](#project-overview)
2. [Design Requirements](#design-requirements)
3. [Application Structure](#application-structure)
4. [Component Library](#component-library)
5. [Responsive Design](#responsive-design)
6. [Interactions & Animations](#interactions--animations)
7. [Accessibility Requirements](#accessibility-requirements)
8. [Tech Stack](#tech-stack)
9. [Implementation Instructions](#implementation-instructions)
10. [Sample Data](#sample-data)

---

## Project Overview

Create a modern, professional web application for Japanese language tutors to generate AI-powered quizzes and assignments using LLM models (Claude/GPT). The system focuses solely on the tutor experience, with final quizzes exported to the Narao learning platform.

### Key Features
- ✅ AI-powered quiz generation using Claude/GPT
- ✅ Japanese language support (Hiragana, Katakana, Kanji, Furigana)
- ✅ Multiple question types (MC, Fill-in-blank, Matching, etc.)
- ✅ JLPT level targeting (N5 to N1)
- ✅ In-line question editing and validation
- ✅ Direct export to Narao platform
- ✅ Responsive, accessible interface

---

## Design Requirements

### Visual Design System

#### Color Palette
```css
/* Primary Colors */
--primary-600: #6366f1;      /* Indigo */
--primary-700: #8b5cf6;      /* Purple */
--primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);

/* Secondary Colors */
--secondary-600: #14b8a6;    /* Teal - Japanese elements */

/* Accent Colors */
--accent-600: #f97316;       /* Orange - CTAs */

/* Neutrals */
--gray-50: #f8fafc;
--gray-100: #f1f5f9;
--gray-200: #e2e8f0;
--gray-300: #cbd5e1;
--gray-400: #94a3b8;
--gray-500: #64748b;
--gray-600: #475569;
--gray-700: #334155;
--gray-800: #1e293b;
--gray-900: #0f172a;

/* Status Colors */
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
```

#### Typography
```css
/* Font Families */
--font-heading: 'Inter', 'Poppins', sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-japanese: 'Noto Sans JP', sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Font Sizes */
--text-xs: 0.75rem;      /* 12px */
--text-sm: 0.875rem;     /* 14px */
--text-base: 1rem;       /* 16px */
--text-lg: 1.125rem;     /* 18px */
--text-xl: 1.25rem;      /* 20px */
--text-2xl: 1.5rem;      /* 24px */
--text-3xl: 1.875rem;    /* 30px */
--text-4xl: 2.25rem;     /* 36px */
```

#### Layout Principles
- Clean, minimal interface
- Ample white space (16px minimum padding)
- Card-based components with subtle shadows
- Responsive grid system (12-column)
- Mobile-first approach
- Maximum content width: 1400px
- Border radius: 8px (cards), 6px (buttons), 4px (inputs)

---

## Application Structure

### Page 1: Dashboard (Home)

**Purpose:** Main landing page showing quiz overview and quick actions

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  [Logo] Japanese Quiz Generator          [👤 Tutor Name ▾]  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Welcome back, Sensei! 👋                               │ │
│  │  Ready to create engaging quizzes for your students?    │ │
│  │                                                          │ │
│  │  [+ Create New Quiz]  [📚 View Library]  [📊 Analytics] │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  Quick Stats:                                                │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌──────────┐│
│  │   📝 42   │  │   ✅ 38   │  │   📤 12   │  │  ⭐ 4.8  ││
│  │  Quizzes  │  │ Published │  │  Drafts   │  │  Rating  ││
│  └───────────┘  └───────────┘  └───────────┘  └──────────┘│
│                                                              │
│  Recent Quizzes:                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ レストラン会話 (Restaurant) • N4 • 15 questions         │ │
│  │ 📅 Jan 15, 2024  👥 28 students  [Edit] [View] [⋮]    │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │ 旅行の準備 (Travel Prep) • N3 • 20 questions           │ │
│  │ 📅 Jan 12, 2024  👥 15 students  [Edit] [View] [⋮]    │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │ 敬語の練習 (Keigo Practice) • N2 • 25 questions        │ │
│  │ 📅 Jan 10, 2024  👥 22 students  [Edit] [View] [⋮]    │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- Header with logo and user menu
- Hero section with greeting and primary CTAs
- 4 stat cards with icons
- List of recent quizzes (max 5) with hover effects
- Each quiz card shows:
  - Title (Japanese/English)
  - JLPT level badge
  - Question count
  - Date created
  - Student count
  - Action buttons: Edit (pencil icon), View (eye icon), More menu (three dots)

---

### Page 2: Quiz Generator Wizard

#### Step 1: Basic Configuration

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Dashboard                        Step 1 of 3      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ━━━━━━━━━━━━━━━━  ──────────────  ──────────────          │
│  1. Configure     2. Generate     3. Review                  │
│                                                              │
│  📋 Quiz Configuration                                       │
│                                                              │
│  Quiz Title *                                                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Japanese: [レストランでの会話              ]         │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ English:  [Restaurant Conversation         ]         │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Target Level *                                              │
│  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐              │
│  │ N5  │  │ N4  │  │ N3  │  │ N2  │  │ N1  │              │
│  └─────┘  └─────┘  └─────┘  └─────┘  └─────┘              │
│           ↑ Selected                                         │
│                                                              │
│  Learning Focus (select multiple) *                          │
│  ☑ Vocabulary in Context    ☐ Hiragana/Katakana            │
│  ☑ Grammar & Particles      ☐ Kanji Recognition            │
│  ☐ Reading Comprehension    ☐ Conversation Practice        │
│                                                              │
│  Topic/Theme *                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ [Restaurant & Dining        ▾]                       │   │
│  │ • Daily Conversation                                 │   │
│  │ • Business Japanese                                  │   │
│  │ • Travel Situations                                  │   │
│  │ • Academic Japanese                                  │   │
│  │ • Custom (free text)                                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Number of Questions *                                       │
│  ┌────────────────────────────────────────────────┐         │
│  │  ──●────────────────────────────────────  15   │         │
│  │  5                                         50   │         │
│  └────────────────────────────────────────────────┘         │
│                                                              │
│  Difficulty Level                                            │
│  ┌────────────────────────────────────────────────┐         │
│  │  ───────●──────────────────────────────  6.5   │         │
│  │  Beginner  Elementary  Intermediate  Advanced  │         │
│  └────────────────────────────────────────────────┘         │
│                                                              │
│                              [Cancel]  [Next: AI Settings →]│
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Progress stepper at top (3 steps)
- Form with clear labels and required field indicators (*)
- Level selector: pill-style buttons, selected state with primary color
- Checkboxes with custom styling for focus areas
- Dropdown with searchable options for topic
- Range sliders with value display for questions and difficulty
- Validation: fields highlight red if empty on "Next" click
- Sticky footer with action buttons

---

#### Step 2: AI Generation Settings

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back                                     Step 2 of 3      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ──────────────  ━━━━━━━━━━━━━━━━  ──────────────          │
│  1. Configure     2. Generate     3. Review                  │
│                                                              │
│  🤖 AI Generation Settings                                   │
│                                                              │
│  Question Type Distribution (Total: 15 questions)            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Multiple Choice (4 options)                          │   │
│  │ ─────●────────────────────────────────  10 questions│   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ Fill in the Blank                                    │   │
│  │ ──────────●───────────────────────────   5 questions│   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ Matching Pairs                                       │   │
│  │ ──────────────────────────────────────   0 questions│   │
│  ├──────────────────────────────────────────────────────┤   │
│  │ Sentence Ordering                                    │   │
│  │ ──────────────────────────────────────   0 questions│   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ 📊 Preview: 67% Multiple Choice • 33% Fill-in-Blank   │ │
│  │ [Pie chart visualization]                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  Japanese Display Options                                    │
│  ☑ Include furigana above kanji (漢字（かんじ）)           │
│  ☐ Include romaji transliteration                           │
│  ☑ Generate distractors from common learner mistakes        │
│                                                              │
│  AI Model Selection                                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ ⦿ Claude Sonnet 4.5 (Recommended) - Fast & accurate │   │
│  │ ○ GPT-4 Turbo - Alternative option                   │   │
│  │ ○ Custom endpoint                                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Creativity Level                                            │
│  ┌────────────────────────────────────────────────┐         │
│  │  ──────────●──────────────────────────  0.7    │         │
│  │  Precise  Balanced  Creative                   │         │
│  └────────────────────────────────────────────────┘         │
│                                                              │
│  Custom Instructions (Optional)                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Focus on polite form (です/ます). Include common    │   │
│  │ restaurant phrases like "注文をお願いします".        │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│                              [← Back]  [Generate Questions →]│
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Question type sliders with real-time total counter
- Pie chart preview (using Chart.js or Recharts)
- Checkboxes for display options
- Radio buttons for AI model (with descriptions)
- Temperature slider (creativity)
- Large textarea for custom instructions
- "Generate Questions" button in accent color (orange)

---

#### Step 2.5: Generation Progress (Modal Overlay)

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                              │
│                                                              │
│         ┌─────────────────────────────────────────┐         │
│         │                                          │         │
│         │  🤖 Generating Your Quiz...              │         │
│         │                                          │         │
│         │  ┌────────────────────────────────────┐ │         │
│         │  │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │ │         │
│         │  └────────────────────────────────────┘ │         │
│         │                                          │         │
│         │  ✓ Analyzing N4 curriculum...            │         │
│         │  ✓ Generating vocabulary questions...    │         │
│         │  ⏳ Creating contextual examples...      │         │
│         │  ⏺ Validating Japanese grammar...       │         │
│         │                                          │         │
│         │  This may take 15-30 seconds            │         │
│         │                                          │         │
│         └─────────────────────────────────────────┘         │
│                                                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Modal with semi-transparent backdrop
- Animated progress bar
- Step-by-step status with checkmarks (✓), loading (⏳), pending (⏺)
- Estimated time remaining
- Cannot be dismissed (no close button)
- Smooth transitions between states

---

#### Step 3: Review & Edit Questions

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back to Generator                        Step 3 of 3      │
├─────────────────────────────────────────────────────────────┤
│  ──────────────  ──────────────  ━━━━━━━━━━━━━━━━          │
│  1. Configure     2. Generate     3. Review                  │
│                                                              │
│  ✏️ Review & Edit Questions                                 │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ ☐ Select All (15)   [🔄 Regenerate] [🗑️ Delete] [⚙️]  │ │
│  │ Generated 15 questions in 24.3 seconds                  │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ ☐  Question 1 of 15                    [Edit] [⋮]      │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │                                                         │ │
│  │ Type: Multiple Choice       Points: 10    Difficulty: ⭐⭐⭐│ │
│  │ Tags: #N4Vocabulary #Particles #Restaurant              │ │
│  │                                                         │ │
│  │ レストランで___を注文（ちゅうもん）しました。         │ │
│  │ 🔊 [Furigana] [Romaji]                                 │ │
│  │                                                         │ │
│  │ English: I ordered ___ at the restaurant.               │ │
│  │                                                         │ │
│  │ Options:                                                │ │
│  │ ● A) ラーメン (raamen) - ramen                         │ │
│  │ ○ B) 新聞 (shinbun) - newspaper                        │ │
│  │ ○ C) 切符 (kippu) - ticket                             │ │
│  │ ○ D) 教科書 (kyoukasho) - textbook                     │ │
│  │                                                         │ │
│  │ ✓ Correct Answer: A                                    │ │
│  │                                                         │ │
│  │ 💡 Explanation:                                         │ │
│  │ '注文する' means to order, typically used with        │ │
│  │ food/drinks. ラーメン (ramen) is the only food item.   │ │
│  │                                                         │ │
│  │ [🔄 Regenerate This] [✂️ Delete] [📋 Duplicate]        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ ☐  Question 2 of 15                    [Edit] [⋮]      │ │
│  │ ... (collapsed by default)                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ... (13 more questions)                                     │
│                                                              │
│  [← Back to Settings]  [💾 Save Draft]  [Next: Publish →]  │
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Bulk action toolbar with checkboxes
- Accordion-style question cards (expand/collapse)
- Each card shows:
  - Checkbox for selection
  - Question number
  - Type badge, points, difficulty stars
  - Tags as colored pills
  - Japanese question with furigana
  - Toggle buttons for furigana/romaji display
  - English translation
  - Answer options with radio button showing correct answer
  - Explanation in gray box
  - Action buttons per question
- Hover effects on cards
- Sticky bottom action bar
- Smooth scroll to top when clicking question numbers

---

### Page 3: Question Editor (Expanded)

**Opens when clicking "Edit" on a question**

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  ✏️ Editing Question 1                              [✕ Close]│
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Question Settings                                           │
│  ┌────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │ Type       │  │ Points: [10] │  │ Difficulty: ⭐⭐⭐●○ │ │
│  │ [MC    ▾]  │  └──────────────┘  └─────────────────────┘ │
│  └────────────┘                                             │
│                                                              │
│  Question Text (Japanese) *                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ レストランで___を注文（ちゅうもん）しました。       │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│  [+ Add Furigana] [🔍 Validate Japanese]                    │
│                                                              │
│  English Translation *                                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ I ordered ___ at the restaurant.                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Answer Options                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ ⦿ A) [ラーメン        ] (raamen)  [🗑️]              │   │
│  │ ○ B) [新聞            ] (shinbun) [🗑️]              │   │
│  │ ○ C) [切符            ] (kippu)   [🗑️]              │   │
│  │ ○ D) [教科書          ] (kyoukasho) [🗑️]            │   │
│  └──────────────────────────────────────────────────────┘   │
│  [+ Add Option]                                              │
│                                                              │
│  Explanation                                                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ '注文する' means to order, typically used with      │   │
│  │ food/drinks. ラーメン (ramen) is the only food item.│   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│  [✨ Improve with AI]                                        │
│                                                              │
│  Tags (optional)                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ [N4Vocabulary ✕] [Particles ✕] [Restaurant ✕]       │   │
│  │ [+ Add tag]                                          │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│                               [Cancel]  [Save Changes]       │
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Modal or side panel (overlay with blur backdrop)
- Form with Japanese IME input support
- Dropdown for question type (changes form fields dynamically)
- Points number input with +/- buttons
- 5-star difficulty selector (clickable stars)
- Textarea for Japanese text with character counter
- "Validate Japanese" button checks grammar/encoding
- Radio buttons for correct answer selection
- Each option has input field + romaji + delete button
- Rich text editor for explanation
- "Improve with AI" button to enhance explanation
- Tag input with autocomplete from existing tags
- Tags displayed as removable pills
- Validation on save (required fields, at least one correct answer)

---

### Page 4: Publish to Narao

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  📤 Publish to Narao Platform                     [✕ Close]  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Quiz Summary                                                │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Title: レストラン会話 (Restaurant Conversation)        │ │
│  │ Level: N4  •  Questions: 15  •  Total Points: 150      │ │
│  │ Estimated Time: 25 minutes                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  Assignment Settings                                         │
│                                                              │
│  Assign to Students *                                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ ⦿ All N4 Students (28 students)                      │   │
│  │ ○ Specific Group:                                    │   │
│  │   ┌────────────────────────────────────────────────┐ │   │
│  │   │ [Select group or students...          ▾]      │ │   │
│  │   └────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Due Date & Time *                                           │
│  ┌──────────────────────┐  ┌──────────────────────┐         │
│  │ 📅 [Jan 25, 2024 ▾]  │  │ 🕐 [11:59 PM    ▾]  │         │
│  └──────────────────────┘  └──────────────────────┘         │
│                                                              │
│  Quiz Settings                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Time Limit:     ☑ [30] minutes                       │   │
│  │ Attempts:       [2 ▾] (1-5 or Unlimited)             │   │
│  │ Shuffle:        ☑ Shuffle questions                  │   │
│  │                 ☑ Shuffle answer options             │   │
│  │ Show Answers:   [After Due Date        ▾]            │   │
│  │                 • Immediately                         │   │
│  │                 • After submission                    │   │
│  │                 • After due date                      │   │
│  │                 • Never (manual release)              │   │
│  │ Grade Display:  [Immediate              ▾]            │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
│  Notification                                                │
│  ☑ Send email notification to students                      │
│  ☑ Post announcement in class feed                          │
│                                                              │
│  ⚠️ Note: Once published, major changes require creating    │
│     a new version. Students will be notified immediately.   │
│                                                              │
│                    [💾 Save as Draft]  [📤 Publish Now]     │
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Modal/page with quiz summary card at top
- Radio buttons for student assignment
- Multi-select dropdown for specific groups/students (with search)
- Date and time pickers
- Checkbox toggle for time limit with number input
- Dropdown for attempts
- Checkboxes for shuffle settings
- Dropdown for answer visibility
- Warning message in yellow info box
- Notification preferences
- Primary action button "Publish Now" in accent color

---

### Page 5: Success Confirmation

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│                                                              │
│                                                              │
│                  ┌───────────────────────┐                   │
│                  │         ✅            │                   │
│                  │   Successfully        │                   │
│                  │   Published!          │                   │
│                  └───────────────────────┘                   │
│                                                              │
│         Your quiz has been published to Narao                │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ レストラン会話 (Restaurant Conversation)                │ │
│  │                                                         │ │
│  │ 👥 28 students notified                                 │ │
│  │ 📅 Due: January 25, 2024 at 11:59 PM                   │ │
│  │ 🔗 Assignment ID: narao_assign_8821                    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  Quick Actions:                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐         │
│  │ 📊 View on Narao     │  │ 📋 Create Similar    │         │
│  └──────────────────────┘  └──────────────────────┘         │
│                                                              │
│                  [← Return to Dashboard]                     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**UI Elements:**
- Centered success icon (animated checkmark)
- Large heading with success message
- Summary card with key details
- Student count with icon
- Due date with icon
- Assignment ID (clickable to copy)
- Two action cards with icons
- Return button to dashboard

---

## Component Library

### 1. Button Component

**Variants:**
```jsx
<Button variant="primary">Create Quiz</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="danger">Delete</Button>
<Button variant="ghost">More Options</Button>
<Button variant="icon"><IconEdit /></Button>
```

**Sizes:** `sm`, `md`, `lg`

**States:** default, hover, active, disabled, loading

**CSS Example:**
```css
.btn-primary {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}
```

---

### 2. Card Component

```css
.card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}
```

**Usage:**
```jsx
<Card>
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>
```

---

### 3. Badge Component

**JLPT Level Badges:**
```jsx
<Badge level="N5">N5</Badge> // Green
<Badge level="N4">N4</Badge> // Blue
<Badge level="N3">N3</Badge> // Yellow
<Badge level="N2">N2</Badge> // Orange
<Badge level="N1">N1</Badge> // Red
```

**CSS:**
```css
.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
}

.badge-n5 { background: #10b981; color: white; }
.badge-n4 { background: #3b82f6; color: white; }
.badge-n3 { background: #f59e0b; color: white; }
.badge-n2 { background: #f97316; color: white; }
.badge-n1 { background: #ef4444; color: white; }
```

---

### 4. Input Fields

**Text Input:**
```jsx
<InputField
  label="Quiz Title"
  placeholder="Enter title..."
  required
  error="This field is required"
/>
```

**CSS:**
```css
.input-field {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 1rem;
  transition: all 0.2s;
}

.input-field:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.input-field.error {
  border-color: #ef4444;
}

.input-field[lang="ja"] {
  font-family: 'Noto Sans JP', sans-serif;
}
```

---

### 5. Range Slider

```jsx
<RangeSlider
  min={5}
  max={50}
  value={15}
  onChange={handleChange}
  label="Number of Questions"
/>
```

**CSS:**
```css
.range-slider {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  outline: none;
}

.range-slider::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  background: #6366f1;
  border-radius: 50%;
  cursor: pointer;
}
```

---

### 6. Dropdown/Select

```jsx
<Select
  options={[
    { value: 'restaurant', label: 'Restaurant & Dining' },
    { value: 'travel', label: 'Travel Situations' },
    { value: 'business', label: 'Business Japanese' }
  ]}
  value="restaurant"
  onChange={handleChange}
  searchable
/>
```

---

### 7. Progress Bar

```jsx
<ProgressBar
  value={75}
  label="Generating questions..."
  animated
/>
```

**CSS:**
```css
.progress-bar {
  width: 100%;
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  transition: width 0.3s ease;
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { background-position: -100% 0; }
  100% { background-position: 100% 0; }
}
```

---

### 8. Modal/Dialog

```jsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Edit Question"
  size="lg"
>
  <ModalBody>
    {/* Content */}
  </ModalBody>
  <ModalFooter>
    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
    <Button variant="primary" onClick={handleSave}>Save</Button>
  </ModalFooter>
</Modal>
```

**CSS:**
```css
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 1000;
  animation: fadeIn 0.2s;
}

.modal-content {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 12px;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideUp 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translate(-50%, -45%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}
```

---

### 9. Toast Notifications

```jsx
<Toast
  type="success"
  message="Quiz published successfully!"
  duration={5000}
  onClose={handleClose}
/>
```

**Types:** `success`, `error`, `warning`, `info`

**CSS:**
```css
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: white;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  animation: slideInRight 0.3s;
  z-index: 2000;
}

.toast-success {
  border-left: 4px solid #10b981;
}

.toast-error {
  border-left: 4px solid #ef4444;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
```

---

### 10. Japanese Text Display

**With Furigana:**
```jsx
<JapaneseText
  text="注文"
  furigana="ちゅうもん"
  showFurigana={true}
  showRomaji={false}
/>
```

**HTML Output:**
```html
<ruby>
  注文
  <rt>ちゅうもん</rt>
</ruby>
```

**CSS:**
```css
.japanese-text {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1.125rem;
  line-height: 2;
}

ruby {
  ruby-align: center;
}

rt {
  font-size: 0.6em;
  color: #64748b;
}
```

---

### 11. Question Type Icons

```jsx
const questionIcons = {
  multiple_choice: <IconCircleCheck />,    // ●○○○
  fill_blank: <IconTextBox />,             // [___]
  matching: <IconArrowsExchange />,        // ⇄
  true_false: <IconCheck />,               // ✓/✗
  sentence_order: <IconArrowsSort />,      // ⇅
  short_answer: <IconPencil />             // ✎
}
```

---

## Responsive Design

### Breakpoints

```css
/* Mobile */
@media (max-width: 639px) {
  /* Single column layout */
  /* Bottom sheet modals */
  /* Stack stat cards */
}

/* Tablet */
@media (min-width: 640px) and (max-width: 1023px) {
  /* 2-column grid */
  /* Larger touch targets */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Full multi-column layouts */
  /* Side-by-side panels */
  /* Hover effects enabled */
}
```

### Mobile Adaptations

**Dashboard (Mobile):**
- Stack stat cards vertically
- Collapse sidebar to hamburger menu
- Full-width quiz cards
- Bottom navigation bar

**Wizard (Mobile):**
- Vertical stepper instead of horizontal
- Full-screen steps
- Sticky bottom CTA buttons
- Collapsible sections

**Question Editor (Mobile):**
- Full-screen modal instead of overlay
- Simplified toolbar
- Single-column layout
- Larger touch targets (minimum 44px)

---

## Interactions & Animations

### Micro-interactions

**Button Click:**
```css
.btn:active {
  transform: scale(0.98);
}
```

**Card Hover:**
```css
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

**Toggle Switch:**
```css
.toggle-switch {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle-switch.active .toggle-handle {
  transform: translateX(24px);
}
```

**Form Submit:**
```jsx
<Button loading={isSubmitting}>
  {isSubmitting ? <Spinner /> : 'Generate Questions'}
</Button>
```

**Success Animation:**
```css
@keyframes checkmark {
  0% {
    transform: scale(0) rotate(0deg);
  }
  50% {
    transform: scale(1.2) rotate(180deg);
  }
  100% {
    transform: scale(1) rotate(360deg);
  }
}

.success-icon {
  animation: checkmark 0.6s ease;
}
```

**Input Error:**
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

.input-field.error {
  animation: shake 0.3s;
}
```

### Page Transitions

**Fade In:**
```css
.page-enter {
  opacity: 0;
}

.page-enter-active {
  opacity: 1;
  transition: opacity 300ms;
}
```

**Slide Between Steps:**
```css
.step-enter {
  transform: translateX(100%);
}

.step-enter-active {
  transform: translateX(0);
  transition: transform 300ms ease-out;
}

.step-exit {
  transform: translateX(0);
}

.step-exit-active {
  transform: translateX(-100%);
  transition: transform 300ms ease-in;
}
```

### Loading States

**Skeleton Loader:**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    #f1f5f9 25%,
    #e2e8f0 50%,
    #f1f5f9 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

**Spinner:**
```css
.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #e2e8f0;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

**Progress Bar (AI Generation):**
```css
.progress-indeterminate {
  position: relative;
  overflow: hidden;
}

.progress-indeterminate::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  animation: progress 1.5s infinite;
}

@keyframes progress {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

---

## Accessibility Requirements

### WCAG 2.1 AA Compliance

**Color Contrast:**
- Text on white: Minimum 4.5:1 ratio
- Large text (18px+): Minimum 3:1 ratio
- UI components: Minimum 3:1 ratio

**Keyboard Navigation:**
```jsx
// All interactive elements must be keyboard accessible
<button
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click Me
</button>
```

**Focus Indicators:**
```css
*:focus-visible {
  outline: 2px solid #6366f1;
  outline-offset: 2px;
}
```

**ARIA Labels:**
```jsx
<button aria-label="Edit question">
  <IconEdit />
</button>

<input
  type="text"
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby="error-message"
/>
{hasError && <span id="error-message" role="alert">Required field</span>}
```

**Screen Reader Support:**
```jsx
<div role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
  Generating questions... 75% complete
</div>

<nav aria-label="Main navigation">
  {/* Navigation items */}
</nav>

<main role="main">
  {/* Main content */}
</main>
```

**Skip Links:**
```jsx
<a href="#main-content" className="skip-link">
  Skip to main content
</a>
```

**Alt Text:**
```jsx
<img src="logo.svg" alt="Japanese Quiz Generator" />
<img src="icon.svg" alt="" role="presentation" /> // Decorative
```

**Form Validation:**
```jsx
<label htmlFor="quiz-title">
  Quiz Title <span aria-label="required">*</span>
</label>
<input
  id="quiz-title"
  type="text"
  aria-required="true"
  aria-invalid={errors.title}
  aria-describedby={errors.title ? "title-error" : undefined}
/>
{errors.title && (
  <span id="title-error" role="alert" className="error-message">
    {errors.title}
  </span>
)}
```

---

## Tech Stack

### Frontend

```json
{
  "framework": "React 18+",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "components": "shadcn/ui or Headless UI",
  "icons": "Lucide React",
  "forms": "React Hook Form + Zod",
  "charts": "Recharts",
  "datepicker": "react-day-picker",
  "state": "Zustand or Context API",
  "http": "Axios",
  "animations": "Framer Motion"
}
```

### Backend (API Integration)

```json
{
  "runtime": "Node.js 18+",
  "framework": "Express.js or Fastify",
  "language": "TypeScript",
  "database": "PostgreSQL + Prisma ORM",
  "ai": "Anthropic Claude API / OpenAI API",
  "validation": "Zod"
}
```

### Development Tools

```json
{
  "bundler": "Vite",
  "package_manager": "npm or pnpm",
  "linting": "ESLint + Prettier",
  "testing": "Vitest + React Testing Library",
  "e2e": "Playwright"
}
```

---

## Implementation Instructions

### Phase 1: Setup & Core UI (Week 1)

**Day 1-2: Project Setup**
```bash
# Create React + TypeScript + Tailwind project
npm create vite@latest japanese-quiz-gen -- --template react-ts
cd japanese-quiz-gen
npm install

# Install dependencies
npm install tailwindcss postcss autoprefixer
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install lucide-react
npm install react-hook-form zod @hookform/resolvers
npm install zustand axios
npm install recharts react-day-picker
npm install framer-motion

# Setup Tailwind
npx tailwindcss init -p
```

**tailwind.config.js:**
```js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#8b5cf6',
          600: '#6366f1',
          700: '#5b21b6',
        },
        secondary: {
          600: '#14b8a6',
        },
        accent: {
          600: '#f97316',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        japanese: ['Noto Sans JP', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  },
  plugins: []
}
```

**Day 3-4: Component Library**
- Create Button component with variants
- Create Card component
- Create Badge component
- Create Input components (text, textarea, number)
- Create Modal component
- Create Toast notification system

**Day 5-7: Dashboard Page**
- Build header with logo and user menu
- Create stats cards grid
- Build recent quizzes list
- Add navigation
- Implement responsive layout

---

### Phase 2: Quiz Generator Wizard (Week 2)

**Day 1-2: Step 1 - Configuration**
- Create wizard layout with stepper
- Build configuration form
- Add JLPT level selector (pill buttons)
- Add focus areas checkboxes
- Add topic dropdown
- Add range sliders for questions and difficulty
- Implement form validation with Zod

**Day 3-4: Step 2 - AI Settings**
- Build question type distribution sliders
- Add pie chart visualization (Recharts)
- Create display options checkboxes
- Add AI model selector (radio buttons)
- Add creativity slider
- Add custom instructions textarea
- Implement state management (Zustand)

**Day 5-7: Step 3 - Question Review**
- Create accordion question cards
- Build bulk action toolbar
- Implement expand/collapse functionality
- Add inline editing buttons
- Create action buttons per question
- Add navigation between steps

---

### Phase 3: Question Editor (Week 3)

**Day 1-3: Editor Modal**
- Build modal overlay with blur backdrop
- Create question settings section
- Add Japanese text input with IME support
- Implement options editor for MC questions
- Add explanation editor
- Create tag input with autocomplete

**Day 4-5: Generation Progress**
- Build progress modal
- Create animated progress bar
- Add step-by-step status indicators
- Implement loading states
- Add AI generation API integration

**Day 6-7: AI Integration**
- Setup Anthropic Claude API client
- Build prompt engineering module
- Implement question generation endpoint
- Add error handling and retries
- Test with sample data

---

### Phase 4: Integration & Publishing (Week 4)

**Day 1-2: Narao Export Modal**
- Build export modal UI
- Create student/group selector
- Add date and time pickers
- Implement quiz settings form
- Add notification preferences

**Day 3-4: Success Page**
- Build success confirmation page
- Add animated success icon
- Create summary card
- Add quick action buttons
- Implement redirect to dashboard

**Day 5-7: API Integration**
- Create Narao API client
- Build export endpoint
- Implement student data fetching
- Add error handling
- Test end-to-end flow

---

### Phase 5: Polish & Responsiveness (Week 5)

**Day 1-2: Animations**
- Add button hover effects
- Implement card animations
- Create page transitions
- Add loading states
- Implement micro-interactions

**Day 3-4: Mobile Responsiveness**
- Test all pages on mobile
- Adjust layouts for tablet
- Fix touch target sizes
- Implement bottom sheets
- Test on multiple devices

**Day 5-7: Accessibility & Testing**
- Add ARIA labels
- Implement keyboard navigation
- Test with screen reader
- Fix color contrast issues
- Add focus indicators
- Final testing and bug fixes

---

## Sample Data

### Mock Quiz Object

```json
{
  "quiz_id": "quiz_001",
  "title_jp": "レストランでの会話",
  "title_en": "Restaurant Conversation",
  "jlpt_level": "N4",
  "topic": "restaurant_dining",
  "focus_areas": ["vocabulary", "particles"],
  "num_questions": 15,
  "difficulty": 6.5,
  "created_at": "2024-01-15T10:30:00Z",
  "status": "draft",
  "questions": [
    {
      "id": 1,
      "type": "multiple_choice",
      "question_jp": "レストランで___を注文（ちゅうもん）しました。",
      "question_en": "I ordered ___ at the restaurant.",
      "furigana": "レストランで___をちゅうもんしました。",
      "romaji": "resutoran de ___ wo chuumon shimashita",
      "options": [
        {
          "id": "A",
          "text": "ラーメン",
          "romaji": "raamen",
          "translation": "ramen",
          "is_correct": true
        },
        {
          "id": "B",
          "text": "新聞",
          "romaji": "shinbun",
          "translation": "newspaper",
          "is_correct": false
        },
        {
          "id": "C",
          "text": "切符",
          "romaji": "kippu",
          "translation": "ticket",
          "is_correct": false
        },
        {
          "id": "D",
          "text": "教科書",
          "romaji": "kyoukasho",
          "translation": "textbook",
          "is_correct": false
        }
      ],
      "correct_answer": "A",
      "explanation": "'注文する' (chuumon suru) means to order, typically used with food/drinks. ラーメン (ramen) is the only food item among the choices.",
      "points": 10,
      "difficulty_score": 3,
      "tags": ["N4Vocabulary", "Particles", "Restaurant"],
      "grammar_points": ["を particle (direct object)"],
      "vocabulary_level": "N5"
    },
    {
      "id": 2,
      "type": "fill_blank",
      "question_jp": "この料理___とてもおいしいです。",
      "question_en": "This dish ___ very delicious.",
      "furigana": "このりょうり___とてもおいしいです。",
      "romaji": "kono ryouri ___ totemo oishii desu",
      "correct_answer": "は",
      "acceptable_answers": ["は", "wa"],
      "explanation": "The particle は (wa) is used to mark the topic of the sentence. This dish (この料理) is the topic being discussed.",
      "points": 10,
      "difficulty_score": 2,
      "tags": ["N5Grammar", "Particles", "TopicMarker"],
      "grammar_points": ["は particle (topic marker)"],
      "vocabulary_level": "N5"
    },
    {
      "id": 3,
      "type": "matching",
      "question_jp": "Match the Japanese words with their English meanings",
      "question_en": "Match the Japanese words with their English meanings",
      "pairs": [
        {
          "left": "メニュー",
          "right": "menu",
          "left_romaji": "menyuu"
        },
        {
          "left": "お水",
          "right": "water",
          "left_romaji": "omizu"
        },
        {
          "left": "お会計",
          "right": "bill/check",
          "left_romaji": "okaikei"
        },
        {
          "left": "予約",
          "right": "reservation",
          "left_romaji": "yoyaku"
        }
      ],
      "points": 15,
      "difficulty_score": 4,
      "tags": ["N4Vocabulary", "Restaurant"],
      "vocabulary_level": "N4"
    }
  ]
}
```

### Mock Student Groups

```json
{
  "groups": [
    {
      "id": "group_001",
      "name": "N4 Winter 2024 Class",
      "student_count": 28,
      "level": "N4"
    },
    {
      "id": "group_002",
      "name": "N3 Advanced Group",
      "student_count": 15,
      "level": "N3"
    },
    {
      "id": "group_003",
      "name": "Beginner Japanese A",
      "student_count": 22,
      "level": "N5"
    }
  ]
}
```

### Mock Narao API Response

```json
{
  "success": true,
  "assignment_id": "narao_assign_8821",
  "assignment_url": "https://narao.platform/assignments/8821",
  "students_notified": 28,
  "message": "Quiz successfully published to Narao platform",
  "created_at": "2024-01-15T10:35:00Z"
}
```

---

## API Endpoints (Backend)

### Quiz Generation

```typescript
// POST /api/quiz/generate
interface GenerateQuizRequest {
  model: 'claude-sonnet-4-5' | 'gpt-4';
  jlpt_level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  topic: string;
  focus_areas: string[];
  num_questions: number;
  question_types: {
    multiple_choice?: number;
    fill_blank?: number;
    matching?: number;
    sentence_order?: number;
  };
  difficulty: number;
  include_furigana: boolean;
  custom_instructions?: string;
}

interface GenerateQuizResponse {
  quiz_id: string;
  questions: Question[];
  metadata: {
    model_used: string;
    tokens_used: number;
    generation_time_ms: number;
  };
}
```

### Question Management

```typescript
// PUT /api/quiz/:id/questions/:questionId
interface UpdateQuestionRequest {
  question_jp?: string;
  question_en?: string;
  options?: QuestionOption[];
  correct_answer?: string;
  explanation?: string;
  points?: number;
  tags?: string[];
}

// POST /api/quiz/:id/questions/:questionId/regenerate
interface RegenerateQuestionRequest {
  feedback?: string;
}
```

### Narao Integration

```typescript
// POST /api/narao/publish
interface PublishToNaraoRequest {
  quiz_id: string;
  assignment_settings: {
    group_id?: string;
    student_ids?: string[];
    due_date: string;
    time_limit_minutes?: number;
    max_attempts: number;
    shuffle_questions: boolean;
    shuffle_answers: boolean;
    show_answers_after: 'immediately' | 'submission' | 'due_date' | 'never';
    grade_visibility: 'immediate' | 'after_submission' | 'manual';
  };
  notifications: {
    send_email: boolean;
    post_announcement: boolean;
  };
}

interface PublishToNaraoResponse {
  success: boolean;
  assignment_id: string;
  assignment_url: string;
  students_notified: number;
  message: string;
}
```

---

## Environment Variables

```env
# API Keys
ANTHROPIC_API_KEY=your_claude_api_key
OPENAI_API_KEY=your_openai_api_key

# Narao Integration
NARAO_API_URL=https://narao.platform/api/v1
NARAO_API_KEY=your_narao_api_key

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/quiz_gen

# App Config
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

---

## Key Features Summary

✅ **Clean, modern UI** with Japanese language support  
✅ **3-step wizard** for intuitive quiz creation  
✅ **AI generation** with Claude/GPT integration  
✅ **Real-time progress** tracking during generation  
✅ **Inline question editing** with validation  
✅ **Japanese IME support** throughout  
✅ **Narao integration** with export settings  
✅ **Responsive design** for all devices  
✅ **Accessibility compliant** (WCAG 2.1 AA)  
✅ **Professional component library**  
✅ **Rich interactions** and animations  

---

## Next Steps

1. ✅ Review this complete specification
2. Set up development environment
3. Initialize project with chosen tech stack
4. Begin Phase 1 implementation
5. Iterate based on tutor feedback
6. Test with real Japanese content
7. Deploy to staging environment
8. Conduct user testing
9. Launch MVP

---

**Document Version:** 1.0  
**Last Updated:** December 15, 2024  
**Created for:** Antigravity IDE Implementation  
**Target Platform:** Japanese Language Quiz Generation System  
**Integration:** Narao Learning Platform

---

*This specification provides complete UI/UX design and technical implementation details for building a production-ready Japanese quiz generation system. All components, layouts, interactions, and code examples are included for immediate development.*
