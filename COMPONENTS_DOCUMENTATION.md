# AAGAAZ 2026-27 - Component Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Intro Screen](#1-intro-screen)
3. [Navbar](#2-navbar)
4. [Hero Section](#3-hero-section)
5. [About College Section](#4-about-college-section)
6. [About AAGAAZ Section](#5-about-aagaaz-section)
7. [Events Section](#6-events-section)
8. [Schedule Section](#7-schedule-section)
9. [Team Section](#8-team-section)
10. [Footer](#9-footer)
11. [Global Styles & Configuration](#global-styles--configuration)

---

## Project Overview

**Project Name:** AAGAAZ 2026-27  
**Theme:** MAYANAGARI - A World Beyond Imagination  
**Type:** Inter-collegiate Cultural Fest Website  
**Institution:** Lords Universal College, Mumbai  
**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion

**Color Palette:**
- Night: `#100C2E`
- Indigo: `#241A5A`
- Purple: `#4B2A7B`
- Dusk Pink: `#B0568F`
- Gold: `#F2C66D`
- Spirit Teal: `#7FE7F0`
- Text: `#F6F1FF`

---

## 1. Intro Screen

### Location
`/components/intro/IntroScreen.tsx`

### Purpose
Full-screen video introduction that plays when users first visit the website. Auto-skips on completion or error.

### Structure
```
IntroScreen (Fixed Overlay)
└── Video Player
    ├── Desktop: /video/aagaaz_intro_desktop.mp4
    └── Mobile: /video/aagaaz_intro_mobile.mp4
```

### Key Features
1. **Responsive Video Sources**
   - Detects screen width
   - Loads optimized video for mobile (<768px) or desktop

2. **Accessibility**
   - Respects `prefers-reduced-motion` preference
   - Skips intro automatically if motion is reduced

3. **Auto-fallback**
   - 3-second timeout if video doesn't start
   - Error handling redirects to main content

4. **Body Scroll Lock**
   - Prevents background scrolling during intro
   - Unlocks on completion

### Styling
- **Background:** Pure black (`bg-black`)
- **Z-index:** 100 (highest layer)
- **Position:** Fixed full-screen (`fixed inset-0`)
- **Video:** `object-cover` fills entire screen

### Transitions
- **Entry:** Fade in (0.5s)
- **Exit:** Fade out (0.5s)
- Uses Framer Motion `AnimatePresence`

---

## 2. Navbar

### Location
`/components/Navbar.tsx`

### Purpose
Persistent navigation bar with smooth scroll links and mobile menu.

### Structure
```
Navbar (Fixed Header)
├── Logo + College Name (Left)
├── Desktop Navigation Links (Right, hidden on mobile)
└── Mobile Menu Button (Right, visible on mobile)

Mobile Menu Overlay (Toggleable)
├── Backdrop (semi-transparent)
└── Full-screen Menu Links (centered)
```

### Navigation Links
- Home (`#hero`)
- About (`#about`)
- Events (`#events`)
- Schedule (`#schedule`)
- Team (`#team`)
- Contact (`#contact`)

### Key Features
1. **Scroll-triggered Background**
   - Transparent initially
   - Becomes `bg-[#241A5A]/90` with backdrop blur after scrolling >100px
   - Border appears: `border-b border-[#F2C66D]/10`

2. **Desktop Navigation (≥768px)**
   - Horizontal link list
   - Hover effects: Text color → `#F2C66D`, animated underline
   - Underline: `h-[2px]` gradient from gold to pink

3. **Mobile Menu (<768px)**
   - Hamburger icon → Menu, Close icon → X
   - Full-screen overlay with blur (`backdrop-blur-xl`)
   - Links staggered animation (60ms delay per item)
   - Body scroll locked when open

### Spacing
- **Height:** 
  - Mobile: `h-16` (64px)
  - Desktop: `h-20` (80px)
- **Horizontal Padding:**
  - Mobile: `px-4` (16px)
  - Tablet: `sm:px-8` (32px)
  - Desktop: `lg:px-12` (48px)
- **Link Spacing:** `gap-8` (32px between links)

### Animations
- **Initial:** Slides down from top (`y: -100 → y: 0`)
- **Background:** Smooth transition (500ms)
- **Mobile Menu Links:** Staggered fade-in with upward motion

### Accessibility
- Focus rings on interactive elements
- ARIA labels on buttons
- Semantic HTML structure

---

## 3. Hero Section

### Location
`/components/hero/HeroSection.tsx`

### Purpose
Landing section with video background, festival logos, countdown, and CTA button.

### Structure
```
Hero Section (Full Viewport Height)
├── Video Background Layer
│   ├── Video: hero_bg.mp4 (desktop) / hero_bg_mobile.mp4 (mobile)
│   └── Dark Gradient Overlays
├── Particle Canvas (Desktop only)
└── Content (Centered)
    ├── "presents" text
    ├── AAGAAZ Logo
    ├── Vertical Divider
    ├── MAYANAGARI Logo
    ├── Event Date (30th & 31st January 2027)
    ├── Countdown Timer
    └── "Explore Events" CTA Button
```

### Key Features
1. **Responsive Video Background**
   - Mobile (<768px): Optimized vertical video
   - Desktop (≥768px): Wide-format video
   - Full-screen coverage with `object-cover`

2. **Video Overlays**
   - Dark gradient: `from-[#100C2E]/70 via-[#100C2E]/50 to-[#100C2E]/90`
   - Mist animation (desktop only): 8s pulse effect

3. **Floating Particles**
   - Custom canvas animation (desktop only)
   - Component: `ParticleCanvas`

4. **Countdown Timer**
   - Target: `2027-01-30T00:00:00+05:30`
   - Live updating display

### Spacing
- **Section Height:** `100svh` (full screen viewport height)
- **Content Padding:** `px-4` (16px horizontal)
- **Max Width:** `max-w-6xl` (1152px)
- **Element Gaps:**
  - "presents" to logos: `mb-8 md:mb-12` (32px/48px)
  - Between logos: `gap-4 md:gap-12` (16px/48px)
  - Date section: `marginTop: 4rem` (64px), `marginBottom: 3.125rem` (50px)
  - Countdown: `marginBottom: 3.125rem` (50px)

### Logo Sizes
- **AAGAAZ Logo:**
  - Mobile: `w-[140px]`
  - Desktop: `w-[280px]`
- **MAYANAGARI Logo:**
  - Mobile: `w-[160px]`
  - Desktop: `w-[320px]`

### Animations
All elements use Framer Motion with staggered delays:
- "presents": delay 0.5s
- AAGAAZ logo: delay 0.7s, duration 0.6s, `y: 20 → 0`
- Divider: delay 0.9s, `scaleY: 0 → 1`
- MAYANAGARI logo: delay 0.9s
- Date: delay 1.1s
- CTA: delay 1.3s

### CTA Button
- **Style:** Glass effect with rounded full border
- **Hover:** Scale up to 1.05
- **Action:** Smooth scroll to `#events` section
- **Padding:** `14px 32px`

### Typography
- **"presents":** 
  - Font: Cinzel (subheading)
  - Size: `text-xs md:text-sm`
  - Tracking: `0.4em`
- **Date:**
  - Font: Cinzel Decorative (heading)
  - Size: `text-xl md:text-3xl`
  - Color: Gold `#F2C66D`
- **CTA:**
  - Size: `text-sm md:text-base`
  - Tracking: `widest`
  - Font: Cinzel (subheading)

---

## 4. About College Section

### Location
`/components/about/AboutCollege.tsx`

### Purpose
Display Vision and Mission of Lords Universal College.

### Structure
```
About College Section
├── Background Gradient
├── Ambient Glow Effects (2)
└── Content Container
    ├── Section Header
    │   ├── Heading: "About College"
    │   ├── Subtitle: "Lords Universal College"
    │   └── Gold Divider Line
    └── 2-Column Grid (1 column on mobile)
        ├── Vision Card
        └── Mission Card
```

### Key Features
1. **Responsive Layout**
   - Mobile: Single column stack
   - Desktop: 2 equal columns

2. **Card Structure** (Both Vision & Mission)
   - Glass effect background
   - Top accent line (animated on hover)
   - Radial glow background (subtle, increases on hover)
   - Icon + Heading (horizontal layout)
   - Body text (justified)

3. **Vision Card**
   - Icon: 🎯
   - Accent Color: Spirit Teal `#7FE7F0`
   - Icon Background: Teal gradient `rgba(127, 231, 240, 0.15)`

4. **Mission Card**
   - Icon: 🚀
   - Accent Color: Gold `#F2C66D`
   - Icon Background: Gold gradient `rgba(242, 198, 109, 0.15)`

### Spacing
- **Section Padding:**
  - Left/Right: `paddingLeft: '20px'`, `paddingRight: '20px'` (mobile spacing fix)
  - Top/Bottom: `section-padding` class (80px mobile, 96px tablet, 128px desktop)

- **Content Container:**
  - Max Width: `max-w-5xl` (1024px)
  - Centered with flex

- **Header Spacing:**
  - Bottom margin: `mb-16` (64px)
  - Divider width: `w-24` (96px)

- **Grid:**
  - Gap: `gap-6 md:gap-10 lg:gap-14` (24px/40px/56px)
  - Top margin: `marginTop: 4rem` (64px)

- **Card Internal Padding:**
  - All sides: `padding: 3rem` (48px)
  - Icon+Heading container: `marginBottom: 2.5rem` (40px)
  - Icon to text gap: `gap-4` (16px)

### Typography
- **Section Heading:**
  - Size: `text-4xl md:text-5xl lg:text-6xl`
  - Font: Cinzel Decorative
  - Color: Gold `#F2C66D`
  
- **Subtitle:**
  - Size: `text-sm md:text-base`
  - Tracking: `0.3em`
  - Color: Spirit Teal `#7FE7F0`

- **Card Heading:**
  - Size: `text-2xl sm:text-3xl`
  - Font: Display (Cinzel Decorative)
  - Gradient: Gold to Pink

- **Body Text:**
  - Size: `text-[0.95rem] sm:text-base`
  - Line height: `1.8`
  - Color: `#F6F1FF/90`
  - Text align: Justify

### Animations
- **Scroll Reveal:** Triggers at `-100px` from viewport
- **Header:** Fade in + slide up (`y: 30 → 0`), 0.6s
- **Vision Card:** Delay 0.2s
- **Mission Card:** Delay 0.4s
- **Hover Effects:**
  - Top accent opacity: 70% → 100%
  - Background glow opacity: 50% → 100%
  - Icon scale: 1 → 1.05

### Background
- **Gradient:** `linear-gradient(180deg, var(--color-purple) 0%, rgba(16, 12, 46, 0.95) 30%, var(--color-purple) 100%)`
- **Ambient Glows:**
  - Top-right: Gold glow `rgba(242, 198, 109, 0.06)`, 500px radius, blur 100px
  - Bottom-left: Teal glow `rgba(127, 231, 240, 0.06)`, 500px radius, blur 100px

---

## 5. About AAGAAZ Section

### Location
`/components/about/AboutAagaaz.tsx`

### Purpose
Explain the AAGAAZ festival and MAYANAGARI theme.

### Structure
```
About AAGAAZ Section
├── Background Gradient
├── Ambient Glow Effects (2)
└── Content Container
    ├── Section Header
    │   ├── Heading: "Mayanagari: A Magical World"
    │   ├── Subtitle: "Where imagination meets reality"
    │   └── Gold Divider Line
    └── 2-Column Grid (1 column on mobile)
        ├── The Festival Card (AAGAAZ)
        └── The Theme Card (MAYANAGARI)
```

### Key Features
1. **The Festival Card**
   - Icon: 🎭
   - Accent Color: Gold `#F2C66D`
   - Sub-label: "AAGAAZ" (uppercase, tracked)
   - Multi-paragraph content with styled quote

2. **The Theme Card**
   - Icon: 🌃
   - Accent Color: Spirit Teal `#7FE7F0`
   - Sub-label: "MAYANAGARI" (uppercase, tracked)
   - Styled quotes and emphasized text

### Spacing
Identical to About College section:
- Section padding: `paddingLeft/Right: 20px`
- Max width: `max-w-5xl`
- Grid gap: `gap-6 md:gap-10 lg:gap-14`
- Card padding: `3rem` all sides
- Header to content: `marginTop: 4rem`

### Typography
- **Main Heading:** "Mayanagari: A Magical World"
  - Same styling as About College
  
- **Card Sub-labels:**
  - "AAGAAZ" / "MAYANAGARI"
  - Size: `text-xs`
  - Tracking: `0.2em`
  - Font weight: Bold
  - Colors: `#F2C66D/80` or `#7FE7F0/80`

- **Body Text:**
  - Base: Same as About College
  - Special styling:
    - Bold festival name: `text-xl md:text-2xl` in heading font
    - Highlighted numbers: `font-semibold` in Spirit Teal
    - Italicized quotes: `text-lg md:text-xl` centered

- **Content Spacing:**
  - Multi-paragraph: `space-y-6` (24px between paragraphs)

### Content Structure
**The Festival Card:**
- Opening paragraph with styled "AAGAAZ" name
- Event scope (80+ colleges)
- Event categories
- Purpose and benefits

**The Theme Card:**
- Opening rhetorical question (centered, italic, gold)
- Theme introduction with styled "MAYANAGARI"
- Theme description
- Event category integration
- Closing tagline (centered, italic, gold)

### Animations
Same pattern as About College:
- Header: delay 0s, duration 0.6s
- Festival Card: delay 0.2s
- Theme Card: delay 0.4s
- Scroll-triggered at `-100px` margin

### Background
- **Gradient:** `linear-gradient(180deg, var(--color-purple) 0%, rgba(75, 42, 123, 0.95) 50%, var(--color-purple) 100%)`
- **Ambient Glows:** Same as About College (gold top-right, teal bottom-left)

---

## 6. Events Section

### Location
`/components/events/EventsSection.tsx`

### Purpose
Display all festival events with filtering by level and modal details.

### Structure
```
Events Section
├── Background Gradient
├── Ambient Glow Effects (2)
└── Content Container (max-w-7xl)
    ├── Section Header
    ├── Level Tabs (Flagship, Level II, Level I)
    ├── Event Cards Grid
    └── Event Modal (conditional)
```

### Key Features
1. **Level Filtering**
   - Three tabs: Flagship, Level II, Level I
   - Icons: ⚡ (Flagship), 🔥 (Level II), ✦ (Level I)
   - Active state with gradient background and shadow
   - Live event count per level

2. **Event Card** (`EventCard.tsx`)
   ```
   Event Card
   ├── Top Row
   │   ├── Bare Icon (3xl size)
   │   └── Category Badge (shortened)
   ├── Event Title (Heading font)
   ├── Theme Subtitle (Italic, teal)
   ├── Description (3-line clamp)
   ├── Meta Pills (Day, Level)
   └── Register Button (Full-width, gold)
   ```

3. **Event Modal** (`EventModal.tsx`)
   - Desktop: Centered modal (max-w-3xl)
   - Mobile: Bottom sheet with drag handle
   - Smooth slide-up animation
   - Body scroll lock with position restoration
   - Back button handling via history API

### Spacing
- **Section Padding:** `paddingLeft/Right: 20px`
- **Content Max Width:** `max-w-7xl` (1280px)
- **Header Spacing:** 
  - Top margin: `6rem` (96px)
  - Bottom margin: `8rem` (128px)
- **Grid:**
  - Gap: `gap-6 lg:gap-8` (24px/32px)
  - Columns: `repeat(auto-fill, minmax(min(100%, 340px), 1fr))`
  - Minimum card width: 340px

### Event Card Spacing
- **Card Padding:** `1.25rem` (20px)
- **Internal Gaps:**
  - Top row to title: `mb-6` (24px)
  - Icon to badge: `gap-3` (12px)
  - Title to subtitle: `mb-1` (4px)
  - Subtitle to description: `mb-5` (20px)
  - Description to pills: `mb-1.5` (6px)
  - Pills to button: `marginTop: auto, marginBottom: 2rem` (32px)
  - Between pills: `gap-2.5` (10px)

### Level Tabs Styling
- **Padding:** `0.625rem 1.25rem` (10px 20px)
- **Font:**
  - Size: `0.8125rem` (13px)
  - Weight: 700
  - Tracking: `0.03em`
- **Active State:**
  - Background: `linear-gradient(135deg, #F2C66D, #B0568F)`
  - Border: `1px solid #F2C66D`
  - Shadow: `0 4px 20px rgba(242, 198, 109, 0.3)`
  - Scale: 1.05
- **Inactive State:**
  - Background: `rgba(17, 24, 39, 0.6)`
  - Border: `1px solid rgba(148, 163, 184, 0.15)`
  - Color: `#94a3b8`

### Event Card Styling
- **Background:** `rgba(36, 26, 90, 0.4)` with backdrop blur
- **Border Radius:** `1.5rem` (24px)
- **Border:** `1px solid rgba(255, 255, 255, 0.08)`
- **Hover:** Translate up 1px
- **Category Badge:**
  - Size: `0.65rem` (10.4px)
  - Padding: `0.35rem 0.85rem`
  - Background: `rgba(242, 198, 109, 0.15)`
  - Color: `#F2C66D`
- **Register Button:**
  - Padding: `py-6` (24px vertical)
  - Background: `#F2C66D`
  - Text: `#100C2E`
  - Font: Extrabold, text-xl
  - Border radius: `1.5rem` (24px)

### Event Modal Features
1. **Scroll Lock Implementation**
   - Saves scroll position on open
   - Sets body to fixed with negative top
   - Restores scroll on close (instant, no animation)

2. **History Integration**
   - Pushes state on open: `{ modalOpen: true }`
   - Handles back button via `popstate` event
   - No URL manipulation (prevents scroll jump)

3. **Modal Sections**
   - Header: Icon, title, theme name, badges
   - Registration Fee: Large display with gold styling
   - Description: Card with white text
   - Rules & Guidelines: Bulleted list with participant info
   - Footer: Close button (mobile) + Register button

4. **Mobile Features**
   - Drag handle indicator
   - Bottom sheet style (rounded top corners only)
   - Touch-optimized button sizing

### Animations
- **Section Reveal:** Scroll-triggered at `-100px`
- **Header:** Fade + slide up, duration 0.6s, delay 0.2s
- **Tab Buttons:** Scale and shadow on active
- **Card Hover:** Translate Y -1px, 300ms
- **Modal:**
  - Entry: Slide up from bottom, `cubic-bezier(0.32, 0.72, 0, 1)`, 300ms
  - Exit: Slide down, 200ms delay before unmount
  - Backdrop: Fade in/out, 300ms

### Data Structure
Events include:
- `id`, `slug`, `name`, `themeName`
- `icon`, `category`, `level`, `day`
- `description`, `rules[]`, `participants`
- `fee`, `formUrl` (optional)

### Modal Accessibility
- Escape key closes
- Click outside closes
- Keyboard focus trap
- ARIA labels on buttons
- Prevents background scroll

---

## 7. Schedule Section

### Location
`/components/schedule/ScheduleSection.tsx`

### Purpose
Display day-wise event schedule with venue information.

### Structure
```
Schedule Section
├── Background Gradient
├── Ambient Glow Effects (2)
└── Content Container (max-w-4xl)
    ├── Section Header
    ├── Day Toggle Tabs (Day 1, Day 2)
    ├── Venue Info Card
    └── Schedule Rows (ScheduleRow components)
```

### Key Features
1. **Day Tabs**
   - Two tabs with active/inactive states
   - Display: Day number, date, event count
   - Active tab has gradient background and shadow
   - Bigger sizing than event level tabs

2. **Venue Card**
   - Displays active day's venue
   - Google Maps link with external icon
   - Glass card styling

3. **Schedule Row** (`ScheduleRow.tsx`)
   ```
   Desktop Layout (≥640px)
   ├── Category Icon (no background)
   ├── Event Name + Theme (flex-grow)
   ├── Time & Venue (right-aligned)
   └── Level Badge (if applicable)

   Mobile Layout (<640px)
   ├── Header Row
   │   ├── Icon
   │   ├── Event Name + Theme
   │   └── Level Badge
   └── Time & Venue Row (2-column grid)
       ├── Time
       └── Venue
   ```

### Spacing
- **Section Padding:** `paddingLeft/Right: 20px`
- **Content Max Width:** `max-w-4xl` (896px)
- **Header Bottom Margin:** `mb-12` (48px)
- **Day Tabs:**
  - Top margin: `3rem` (48px)
  - Bottom margin: `3rem` (48px)
  - Gap between tabs: `gap-4` (16px)
- **Venue Card:**
  - Padding: `1.5rem` (24px)
  - Bottom margin: `mb-8` (32px)
- **Schedule List:**
  - Top margin: `4rem` (64px)
  - Gap between rows: `gap-1.5rem` (24px)

### Schedule Row Spacing
**Desktop:**
- Padding: `p-6` (24px)
- Min height: `72px`
- Gap: `gap-4` (16px)
- Icon size: `text-3xl sm:text-4xl` (48px/56px)
- Badge margin: `marginRight: 0.5rem` (8px)

**Mobile:**
- Padding: `20px`
- Header gap: `gap-3` (12px)
- Icon size: `text-3xl` (48px)
- Event name bottom margin: `mb-2` (8px)
- Time & venue grid:
  - Columns: `1fr 1fr`
  - Gap: `16px`
  - Top padding/margin: `16px`
  - Border top: `1px solid rgba(148, 163, 184, 0.15)`

### Day Tab Styling
- **Padding:** `1rem 2.5rem` (16px 40px)
- **Border Radius:** `1.5rem` (24px)
- **Active State:**
  - Background: `linear-gradient(135deg, #F2C66D, #B0568F)`
  - Border: `1px solid #F2C66D`
  - Shadow: `0 4px 25px rgba(242, 198, 109, 0.3)`
  - Scale: 1.05
  - Text color: `var(--color-night)` (dark)
- **Inactive State:**
  - Background: `rgba(17, 24, 39, 0.6)`
  - Border: `1px solid rgba(148, 163, 184, 0.15)`
  - Color: `#94a3b8` (slate)

### Level Badge Styling
Three tiers with distinct colors:
- **Level I:**
  - Icon: ✦
  - Color: `#CD7F32` (Bronze)
  - Background: `rgba(205, 127, 50, 0.15)`
  - Border: `rgba(205, 127, 50, 0.4)`
- **Level II:**
  - Icon: 🔥
  - Color: `#FFA500` (Orange)
  - Background: `rgba(255, 165, 0, 0.15)`
  - Border: `rgba(255, 165, 0, 0.4)`
- **Flagship:**
  - Icon: ⚡
  - Color: `#FFD700` (Gold)
  - Background: `rgba(255, 215, 0, 0.15)`
  - Border: `rgba(255, 215, 0, 0.4)`

**Badge Sizing:**
- Desktop: Text `text-xs`, padding `px-3 py-1.5`
- Mobile: Text `10px`, padding `6px 10px`, abbreviated text ("FLAG", "L1", "L2")

### Venue Card Styling
- **Glass Effect:** `glass-card` class
- **Padding:** `1.5rem` (24px)
- **Icons:**
  - MapPin: `w-5 h-5`, color `#F2C66D`
  - ExternalLink: `w-4 h-4`
- **Typography:**
  - Venue name: `text-xl`, font Cinzel, color `#7FE7F0`
  - Address: `text-sm`, color `#F6F1FF/80`
  - Link: `text-sm`, color `#F2C66D`, hover `#7FE7F0`

### Schedule Row Typography
- **Event Name:**
  - Desktop: `text-base`
  - Mobile: `15px`
  - Font: Heading (Cinzel Decorative)
  - Color: White
  - Mobile: Wraps with `word-break: break-word`
- **Theme Name:**
  - Desktop: `text-xs`
  - Mobile: `13px`
  - Italic, color `#7FE7F0`
- **Time/Venue:**
  - Desktop: `text-xs`, color `slate-400/500`
  - Mobile: `13px`, color `slate-300`

### Data Structure
Schedule items include:
- `event` (name)
- `themeName` (optional)
- `time` (e.g., "Time TBA")
- `venue` (optional)
- `icon` (emoji)
- `level` (I, II, or FLAGSHIP)

### Responsive Behavior
- **Desktop (≥640px):** Horizontal row layout, compact display
- **Mobile (<640px):** Stacked layout, larger touch targets, full event names visible

### Animations
- **Header:** Fade + slide up, duration 0.6s
- **Venue Card:** Fade + slide up, duration 0.6s, delay 0.3s
- **Schedule Rows:** Individual `data-reveal` triggers (likely scroll-based)

---

## 8. Team Section

### Location
`/components/team/TeamSection.tsx`

### Purpose
Display organizing committee members grouped by department.

### Structure
```
Team Section
├── Background Gradient
├── Ambient Glow Effects (2)
└── Content Container (max-w-7xl)
    ├── Section Header
    ├── Department Rows (Stacked with large spacing)
    │   ├── DepartmentRow (Technical Team)
    │   ├── DepartmentRow (Marketing & PR)
    │   ├── DepartmentRow (Creative Team)
    │   ├── DepartmentRow (Events Coordination)
    │   └── DepartmentRow (Logistics & Operations)
    └── Yellow Divider Line
```

### Key Features
1. **Departmental Grouping**
   - Members auto-grouped by `department` property
   - Each department rendered as separate row

2. **DepartmentRow Component** (`DepartmentRow.tsx`)
   ```
   Department Row
   ├── Department Heading (Centered)
   └── Member Grid (Responsive)
       └── Member Cards
           ├── Profile Image (Circular)
           ├── Name
           ├── Designation
           └── Social Links (LinkedIn, Instagram, Email)
   ```

3. **Responsive Grid**
   - Mobile: 1 column
   - Tablet: 2 columns
   - Desktop: 3-4 columns (auto-fit based on content)

### Spacing
- **Section Padding:**
  - Standard `section-padding` class
  - Additional left/right padding via container

- **Content Max Width:** `max-w-7xl` (1280px)

- **Header Spacing:**
  - Bottom margin: `5rem` (80px)
  - Standard header structure with divider

- **Between Departments:**
  - Mobile: `space-y-32` (128px)
  - Desktop: `md:space-y-40` (160px)

- **Yellow Divider:**
  - Top margin: `6rem` (96px)
  - Max width: `max-w-6xl`
  - Height: `4px` (h-1)
  - Glow: `0 0 20px rgba(242, 198, 109, 0.6)`

### Department Row Spacing
- **Department Heading:**
  - Bottom margin: Varies by design
  - Centered alignment

- **Member Grid:**
  - Gap: Responsive (typically `gap-6 md:gap-8`)
  - Columns: Auto-fit responsive layout

### Member Card Structure
Typical card includes:
- **Profile Image:**
  - Circular with border
  - Placeholder or actual image
  - Hover effects (scale, shadow)

- **Name:**
  - Font: Heading (Cinzel Decorative)
  - Size: `text-lg md:text-xl`
  - Color: White
  - Center aligned

- **Designation:**
  - Font: Body
  - Size: `text-sm`
  - Color: Gold or Teal
  - Center aligned

- **Social Links:**
  - Horizontal layout
  - Icon-only buttons
  - Hover effects (color change, scale)

### Typography
- **Section Heading:** "Our Team"
  - Size: `text-3xl md:text-5xl`
  - Font: Cinzel Decorative
  - Color: Gold `#F2C66D`

- **Subtitle:** "Meet the organizing committee"
  - Size: `text-sm md:text-base`
  - Tracking: `0.3em`
  - Color: Spirit Teal `#7FE7F0`
  - Uppercase

### Data Structure
Team members include:
- `name` (string)
- `designation` (string)
- `department` (string)
- `image` (string, optional)
- `linkedin` (URL, optional)
- `instagram` (URL, optional)
- `email` (string, optional)

### Animations
- **Header:** Fade + slide up, duration 0.6s, scroll-triggered
- **Department Rows:** Individual `data-reveal` attributes (scroll-based)
- **Member Cards:** Likely staggered on scroll reveal

### Background
- **Gradient:** `linear-gradient(180deg, var(--color-purple) 0%, rgba(16, 12, 46, 0.95) 30%, var(--color-purple) 100%)`
- **Ambient Glows:** Gold top-right, Teal bottom-left (500px radius, blur 100px)

### Yellow Divider Styling
- **Gradient:** `linear-gradient(90deg, transparent 0%, #F2C66D 20%, #F2C66D 80%, transparent 100%)`
- **Glow Effect:** Box shadow with gold color
- **Purpose:** Visual separator before footer

---

## 9. Footer

### Location
`/components/footer/Footer.tsx`

### Purpose
Provide contact information, quick links, event details, sponsors, and credits.

### Structure
```
Footer (#contact)
├── Top Border
└── Main Content Container
    ├── 4-Column Grid (Responsive)
    │   ├── About/Branding Column
    │   │   ├── Lords College Logo
    │   │   ├── AAGAAZ + MAYANAGARI Logos
    │   │   ├── Event Date
    │   │   └── Instagram Link
    │   ├── Quick Links Column
    │   │   └── Navigation Links (About, Events, Schedule, Team, Contact)
    │   ├── Event Details Column
    │   │   └── Theme, Dates, Venues
    │   └── Contact Column
    │       └── Phone Numbers + Email
    ├── Sponsors Section
    │   ├── Bake Haven
    │   └── Pride Computer Education
    ├── Developer Credit Badge
    └── Bottom Copyright Bar
```

### Key Features
1. **Responsive Grid**
   - Mobile: 1 column stack
   - Tablet: 2 columns (`md:grid-cols-2`)
   - Desktop: 4 columns (`lg:grid-cols-4`)

2. **Logo Display**
   - Lords Universal College text logo (top)
   - AAGAAZ + divider + MAYANAGARI (icons with separator)

3. **Social Link**
   - Instagram only: aagaaz_lucm
   - Circular glass button with icon
   - Pink hover effect

4. **Quick Links**
   - Smooth scroll navigation
   - Arrow prefix on each link
   - Hover color change to white

5. **Sponsors**
   - Glassmorphic cards with glow effects
   - Responsive image sizing
   - Hover effects (enhanced blur/glow)

6. **Developer Credit**
   - Circular badge with LinkedIn link
   - "Developed with ❤️ by Ajay Prajapati"
   - Gradient text effect
   - Red theme colors

### Spacing
- **Section Top Padding:** `50px`
- **Section Bottom Padding:** `pb-20` (80px)
- **Container Padding:** `32px` left/right
- **Grid Gap:** `gap-8` (32px)
- **Column Internal Spacing:**
  - Logos: `marginBottom: 2rem` between each
  - Lists: `space-y-4` (16px) or `gap-3/gap-10` (12px/40px)
- **Sponsors Section:**
  - Top padding: `48px`
  - Top/bottom margins: `16px`/`48px`
  - Logo gap: `gap-8 md:gap-12` (32px/48px)
- **Developer Credit:**
  - Bottom margin: `32px`
  - Badge width: `280px`
  - Padding: `14px 20px`
- **Bottom Bar:**
  - Top padding: `32px`

### Typography
- **Quick Links Heading:**
  - Size: `text-xl`
  - Weight: Bold
  - Color: White

- **Event Details/Contact Headings:**
  - Size: `text-xl`
  - Weight: Bold
  - Color: White

- **Link Text:**
  - Size: `text-sm`
  - Color: `white/60` (hover: white)

- **Event Detail Labels:**
  - Size: `text-sm`
  - Font weight: Medium
  - Color: Spirit Teal `#7FE7F0`

- **Sponsors Heading:**
  - Size: `text-xl`
  - Font: Cinzel (subheading)
  - Color: Gold `#F2C66D`
  - Center aligned

- **Developer Credit:**
  - Label text: `text-xs`, color `white/70`
  - Name: `text-sm`, bold, gradient (red-400 to pink-400)

- **Copyright:**
  - Size: `text-sm`
  - Color: `white/50`

### Social Icons
Custom SVG components:
- **Instagram:** Path-based SVG, `w-5 h-5`
- **LinkedIn:** Path-based SVG (in developer credit)

### Contact Details
Phone numbers include:
- Multiple contacts with names
- Format: `+91 XXXXX XXXXX`
- Clickable `tel:` links

Email:
- Format: clickable `mailto:` link
- Break-all for long addresses

### Sponsor Styling
- **Card Background:** `bg-white/5` with backdrop blur
- **Border:** `border-[#F2C66D]/20` (hover: `/40`)
- **Glow Effect:** Absolute pseudo-element with radial gradient
- **Image Sizing:**
  - Mobile: `h-16` (64px)
  - Desktop: `h-20` (80px)
  - Width: Auto (maintains aspect)

### Quick Links Behavior
- Prevents default anchor navigation
- Uses `scrollIntoView({ behavior: "smooth" })`
- Targets section IDs: `#about`, `#events`, `#schedule`, `#team`, `#contact`

### Developer Credit Styling
- **Background:** Glass effect
- **Border:** `border-red-400/30` (hover: `/60`)
- **Hover:** Scale 1.05
- **Link Target:** LinkedIn profile
- **Opens in:** New tab (`target="_blank"`)

### Background
- **Gradient:** `linear-gradient(180deg, var(--color-purple) 0%, var(--color-indigo) 100%)`
- **Top Border:** `border-t border-white/10`

### Venue Information
Displays from `VENUES` constant:
- Day 1: Lords Universal College (Goregaon West)
- Day 2: Second venue location

### Responsive Behavior
- **Mobile (<768px):**
  - Single column stack
  - Full-width elements
  - Touch-optimized button sizes

- **Desktop (≥768px):**
  - 4-column layout
  - Center-aligned columns (except About, left-aligned)
  - Larger logo sizes

---

## Global Styles & Configuration

### Location
`/app/globals.css`

### Key Global Rules

1. **CSS Reset**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

2. **HTML**
```css
html {
  scroll-behavior: auto; /* Changed from smooth to fix modal scroll jump */
}
```

3. **Body**
```css
body {
  background: var(--night);
  color: var(--foreground);
  font-family: var(--font-body), sans-serif;
  overflow-x: hidden; /* Prevents horizontal scroll */
}
```

4. **Custom Scrollbar**
- Width: 10px
- Track: `var(--night)` (dark)
- Thumb: `var(--purple)` (hover: `var(--gold)`)
- Border radius: 5px

5. **Utility Classes**

**Glass Effect:**
```css
.glass-effect {
  background: rgba(36, 26, 90, 0.4);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(242, 198, 109, 0.1);
}
```

**Glass Card:**
```css
.glass-card {
  background: rgba(36, 26, 90, 0.4);
  backdrop-filter: blur(12px);
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-4px);
  border-color: rgba(242, 198, 109, 0.3);
}
```

**Gradient Text:**
```css
.gradient-text-gold {
  background: linear-gradient(135deg, #F2C66D 0%, #B0568F 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Section Padding:**
```css
.section-padding {
  padding-top: 5rem;    /* 80px */
  padding-bottom: 5rem;
}

@media (min-width: 640px) {
  .section-padding {
    padding-top: 6rem;    /* 96px */
    padding-bottom: 6rem;
  }
}

@media (min-width: 1024px) {
  .section-padding {
    padding-top: 8rem;    /* 128px */
    padding-bottom: 8rem;
  }
}
```

### Fonts
Configured in `/app/layout.tsx`:
- **Heading:** Cinzel Decorative (weights: 400, 700, 900)
- **Subheading:** Cinzel (weights: 400, 500, 600, 700)
- **Body:** Inter (variable weights)

Usage:
```tsx
font-[family-name:var(--font-heading)]
font-[family-name:var(--font-subheading)]
font-[family-name:var(--font-body)] // default
```

### Tailwind v4 Configuration
Using new `@theme` directive in `globals.css`:
```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-night: var(--night);
  /* ... etc */
  --font-heading: var(--font-cinzel-decorative);
  --font-subheading: var(--font-cinzel);
  --font-body: var(--font-inter);
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Common Patterns & Best Practices

### 1. Mobile Spacing Fix
All sections with cards use inline styles for mobile edge spacing:
```tsx
style={{
  paddingLeft: '20px',
  paddingRight: '20px',
}}
```

### 2. Scroll Reveal Pattern
Most sections use Framer Motion's `useInView`:
```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: "-100px" });

<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6 }}
>
```

### 3. Section Structure Template
```tsx
<section
  id="section-id"
  ref={ref}
  className="relative section-padding overflow-hidden"
  style={{
    background: 'linear-gradient(...)',
    paddingLeft: '20px',
    paddingRight: '20px',
  }}
>
  {/* Ambient glows */}
  <div className="absolute top-20 right-10 w-[500px] h-[500px]..." />
  <div className="absolute bottom-20 left-10 w-[500px] h-[500px]..." />
  
  {/* Content */}
  <div className="w-full flex flex-col items-center justify-center relative z-10">
    <div className="w-full max-w-[SIZE]xl mx-auto flex flex-col items-center">
      {/* Header */}
      {/* Content */}
    </div>
  </div>
</section>
```

### 4. Responsive Typography Scale
- **Headings:** `text-3xl md:text-5xl lg:text-6xl`
- **Subheadings:** `text-xl md:text-2xl`
- **Body:** `text-sm md:text-base`
- **Small:** `text-xs md:text-sm`

### 5. Glass Card Pattern
```tsx
<div className="glass-card overflow-hidden w-full group relative flex flex-col h-full">
  {/* Top accent */}
  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r..." />
  
  {/* Background glow */}
  <div className="absolute inset-0 bg-[radial-gradient(...)]" />
  
  {/* Content */}
  <div className="relative z-10" style={{ padding: '3rem' }}>
    {/* ... */}
  </div>
</div>
```

### 6. Animation Delays
Stagger content reveals by 0.2s increments:
- Header: 0s
- First item: 0.2s
- Second item: 0.4s
- Third item: 0.6s

---

## Performance Optimizations

1. **Image Optimization**
   - Using Next.js `<Image>` component
   - Priority loading for hero images
   - Lazy loading for below-fold content

2. **Video Loading**
   - Responsive sources (mobile/desktop)
   - `preload="auto"` for intro
   - Error handling with fallbacks

3. **Animation Performance**
   - Framer Motion with GPU-accelerated transforms
   - `once: true` for scroll reveals (don't repeat)
   - Respects `prefers-reduced-motion`

4. **Code Splitting**
   - Component-based architecture
   - Modal lazy loaded when needed
   - Particle canvas only on desktop

5. **Scroll Lock**
   - Prevents layout shift during modals
   - Preserves exact scroll position
   - No smooth scroll on restoration (instant)

---

## Accessibility Features

1. **Semantic HTML**
   - Proper heading hierarchy (h1, h2, h3)
   - Semantic section elements
   - ARIA labels on interactive elements

2. **Keyboard Navigation**
   - All interactive elements focusable
   - Focus indicators (rings)
   - Escape key closes modals

3. **Screen Reader Support**
   - Hidden h1 for SEO (sr-only)
   - ARIA labels on icon buttons
   - Alt text on all images

4. **Motion Preferences**
   - Respects `prefers-reduced-motion`
   - Skips intro animation if reduced motion preferred
   - Disables all animations via CSS media query

5. **Color Contrast**
   - WCAG AA compliant text colors
   - High contrast for important CTAs
   - Multiple visual indicators (not color alone)

---

## Browser Compatibility

**Tested & Supported:**
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+

**Mobile:**
- iOS Safari 17+
- Chrome Mobile
- Samsung Internet

**Key Features:**
- CSS backdrop-filter
- CSS grid
- Flexbox
- CSS custom properties
- ES6+ JavaScript
- Intersection Observer API

---

## Maintenance Notes

### Common Issues & Solutions

1. **Cards touching screen edges on mobile**
   - **Cause:** Tailwind padding classes not applying in v4
   - **Solution:** Use inline styles `paddingLeft/Right: '20px'`

2. **Modal scroll jump on close**
   - **Cause:** `scroll-behavior: smooth` in globals.css
   - **Solution:** Changed to `scroll-behavior: auto`
   - **Also:** Removed `window.history.back()` from close handler

3. **Video not loading**
   - **Fallback:** 3-second timeout in IntroScreen
   - **Error handler:** Skips to main content
   - **User option:** Skip button (if implemented)

4. **Glass effects not visible**
   - **Check:** Browser supports `backdrop-filter`
   - **Fallback:** Background color with higher opacity

### Future Enhancements

1. Add event search/filter by category
2. Implement event favorites/bookmarking
3. Add registration form integration
4. Add Google Maps embed for venues
5. Add image gallery section
6. Add testimonials from previous years
7. Implement dark/light mode toggle
8. Add WhatsApp contact integration
9. Add social media feed embed
10. Add countdown on mobile navbar

---

## File Structure Overview

```
/app
├── layout.tsx          # Root layout, font config, metadata
├── page.tsx            # Home page, component assembly
└── globals.css         # Global styles, Tailwind config

/components
├── Navbar.tsx                    # Navigation
├── hero/
│   ├── HeroSection.tsx          # Landing section
│   ├── ParticleCanvas.tsx       # Background animation
│   └── Countdown.tsx            # Event countdown
├── intro/
│   └── IntroScreen.tsx          # Opening video
├── about/
│   ├── AboutCollege.tsx         # Vision & Mission
│   └── AboutAagaaz.tsx          # Festival & Theme
├── events/
│   ├── EventsSection.tsx        # Event grid with filters
│   ├── EventCard.tsx            # Individual event card
│   └── EventModal.tsx           # Event details modal
├── schedule/
│   ├── ScheduleSection.tsx      # Day-wise schedule
│   └── ScheduleRow.tsx          # Individual schedule row
├── team/
│   ├── TeamSection.tsx          # Team display
│   └── DepartmentRow.tsx        # Department-grouped cards
├── footer/
│   └── Footer.tsx               # Footer with links & contact
└── ui/
    └── SectionHeading.tsx       # Reusable heading component

/data
├── events.ts          # Event data & level counts
├── schedule.ts        # Day 1 & Day 2 schedules
├── team.ts            # Team member details
└── links.ts           # URLs, contacts, venues

/public
├── images/            # Logos, team photos, sponsors
├── video/             # Intro & hero background videos
└── ...               # Other static assets

/types
└── index.ts          # TypeScript type definitions
```

---

## Conclusion

This documentation covers the complete structure, styling, spacing, and functionality of every major component in the AAGAAZ 2026-27 website. Use this as a reference for maintenance, updates, or creating similar projects.

**Last Updated:** January 2025  
**Version:** 1.0  
**Maintained By:** Ajay Prajapati
