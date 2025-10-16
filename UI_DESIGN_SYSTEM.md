# UI/UX Design System & Color Scheme

## 🎨 Color Palette

### Primary Colors
```css
/* Blue Gradient (Main Brand) */
--primary-blue-start: #3B82F6     /* blue-500 */
--primary-blue-end: #6366F1       /* indigo-600 */

/* Purple Gradient (Secondary) */
--secondary-purple-start: #A855F7 /* purple-500 */
--secondary-purple-end: #EC4899   /* pink-600 */

/* Success Green */
--success-green-start: #10B981    /* green-500 */
--success-green-end: #059669      /* emerald-600 */

/* Warning Orange */
--warning-orange-start: #F59E0B   /* orange-500 */
--warning-orange-end: #EF4444     /* red-500 */
```

### Background Colors
```css
/* Light Mode */
--bg-primary: linear-gradient(to bottom right, #EFF6FF, #EEF2FF, #FAF5FF)
/* from-blue-50 via-indigo-50 to-purple-50 */

--bg-card: #FFFFFF
--bg-card-hover: #F8FAFC          /* slate-50 */

/* Dark Accents (for contrast) */
--bg-dark: #1E293B                /* slate-800 */
--bg-darker: #0F172A              /* slate-900 */
```

### Text Colors
```css
--text-primary: #111827            /* gray-900 */
--text-secondary: #6B7280          /* gray-500 */
--text-muted: #9CA3AF             /* gray-400 */
--text-white: #FFFFFF
--text-blue: #3B82F6              /* blue-500 */
```

---

## 🏗️ Layout Structure

### Sidebar Navigation
- **Width**: 288px (18rem / w-72)
- **Background**: Gradient from blue-600 → blue-700 → indigo-800
- **Position**: Fixed left, full height
- **Mobile**: Slide-in drawer with overlay

### Main Content Area
- **Margin Left**: 288px on desktop (lg:ml-72)
- **Padding**: 32px (p-8 on desktop, p-4 on mobile)
- **Max Width**: 1280px (max-w-7xl)
- **Background**: Gradient blue-50 → indigo-50 → purple-50

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
sm:  640px   /* Small tablets */
md:  768px   /* Tablets */
lg:  1024px  /* Desktop (sidebar appears) */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large desktop */
```

### Mobile (<1024px)
- Sidebar hidden by default
- Hamburger menu button (top-left)
- Full-width content
- Stacked cards (grid-cols-1)

### Desktop (≥1024px)
- Sidebar always visible
- Content offset by sidebar width
- Multi-column grids (grid-cols-2, grid-cols-4)

---

## 🎴 Component Styles

### Cards
```jsx
/* Base Card */
<Card className="border-0 shadow-xl bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

/* Gradient Card */
<Card className="border-0 shadow-xl bg-gradient-to-br from-white to-blue-50">

/* Stat Card */
<div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
```

### Buttons
```jsx
/* Primary Button */
<Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg">

/* Outline Button */
<Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50">

/* Icon Button */
<Button className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
  <Icon className="w-6 h-6" />
</Button>
```

### Badges
```jsx
/* Success */
<Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">

/* Info */
<Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">

/* Warning */
<Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
```

---

## 🎯 Page Layouts

### Dashboard (`/dashboard`)
```
┌─────────────────────────────────────────┐
│ Sidebar (288px)  │ Main Content         │
│                  │                       │
│ • Dashboard      │ Welcome Header        │
│ • New Interview  │ (Blue gradient bg)    │
│ • Analytics      │                       │
│ • Profile        │ Quick Stats (4 cols)  │
│                  │ ┌───┬───┬───┬───┐    │
│                  │ │Tot│Com│Avg│Str│    │
│                  │ └───┴───┴───┴───┘    │
│                  │                       │
│ • Settings       │ Quick Actions (2 cols)│
│ • Help           │ ┌──────┬──────┐      │
│                  │ │Start │View  │      │
│                  │ │Inter │Analy │      │
│                  │ └──────┴──────┘      │
│ User Profile     │                       │
└─────────────────────────────────────────┘
```

### Interview Session (`/interview/[id]`)
```
┌─────────────────────────────────────────┐
│ Sidebar │ Fixed Timer     │ Main Area   │
│         │  (top-right)    │             │
│         │   ⏱️ 1:25       │ Progress    │
│         │                 │ ▓▓▓▓▓░░░    │
│         │                 │             │
│         │  ┌───────────┐ │ Question    │
│         │  │Interviewer│ │ Card        │
│         │  │  Avatar   │ │             │
│         │  │           │ │ Answer      │
│         │  │  Stats    │ │ Textarea    │
│         │  └───────────┘ │             │
│         │                 │ Real-time   │
│         │                 │ Feedback    │
│         │                 │ • 50 words  │
│         │                 │ • Good!     │
└─────────────────────────────────────────┘
```

### Results Page (`/interview/[id]/results`)
```
┌─────────────────────────────────────────┐
│ Sidebar │ Main Content Area             │
│         │                               │
│         │  Interview Complete! 🎊       │
│         │  Overall Score: 85/100        │
│         │  (Large gradient number)      │
│         │                               │
│         │  ┌───┬───┬───┬───┐          │
│         │  │📊 │⏰ │🎯 │📈 │          │
│         │  │85%│Time│Ques│Grow│        │
│         │  └───┴───┴───┴───┘          │
│         │                               │
│         │  Score Breakdown              │
│         │  Highest/Average/Lowest       │
│         │                               │
│         │  Question-by-Question         │
│         │  (Accordion style)            │
└─────────────────────────────────────────┘
```

---

## 🎨 Color Application Guide

### Landing Page
- Background: `bg-gradient-to-br from-blue-50 to-indigo-100`
- Hero text: `text-gray-900` with gradient for emphasis
- Feature cards: `bg-white rounded-xl shadow-lg`
- CTA buttons: Gradient blue-600 → indigo-600

### Dashboard
- Background: Gradient blue-50 → indigo-50 → purple-50
- Welcome header: Gradient blue-600 → indigo-600 with white text
- Stat cards: Individual gradients (blue, green, purple, orange)
- Action cards: Hover effects with gradient overlays

### Interview Pages
- Background: Same gradient as dashboard
- Timer badge: Blue gradient with white text
- Question cards: White with blue accents
- Submit buttons: Blue gradient
- Feedback cards: Green gradient (positive)

### Results Page
- Background: Same gradient
- Overall score: Large gradient text (blue → indigo)
- Stat cards: Individual color gradients
- Score breakdown: Progress bars with gradients
- Question cards: White with colored accents based on score

---

## 💫 Animations & Transitions

### Hover Effects
```css
/* Card Hover */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  transition: all 300ms ease;
}

/* Button Hover */
.button:hover {
  transform: scale(1.05);
  transition: transform 200ms ease;
}

/* Icon Hover */
.icon-hover:hover {
  transform: scale(1.1);
  transition: transform 200ms ease;
}
```

### Loading States
```jsx
/* Spinner */
<div className="animate-spin w-6 h-6 border-4 border-blue-600 border-t-transparent rounded-full" />

/* Pulse */
<div className="animate-pulse bg-gray-200 rounded-lg" />
```

### Transitions
```css
/* Sidebar slide */
.sidebar {
  transition: transform 300ms ease;
}

/* Fade in */
.fade-in {
  animation: fadeIn 500ms ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

---

## 📐 Spacing System

### Padding
```css
p-4   /* 16px - Small cards, mobile */
p-6   /* 24px - Regular cards */
p-8   /* 32px - Large sections, desktop */
```

### Margins
```css
mb-4  /* 16px - Between small elements */
mb-6  /* 24px - Between cards */
mb-8  /* 32px - Between sections */
```

### Gaps (Grid/Flex)
```css
gap-4  /* 16px - Small grids */
gap-6  /* 24px - Regular grids */
gap-8  /* 32px - Large grids */
```

---

## 🔤 Typography

### Headings
```jsx
/* H1 - Page Title */
<h1 className="text-3xl lg:text-4xl font-bold text-gray-900">

/* H2 - Section Title */
<h2 className="text-2xl font-bold text-gray-900">

/* H3 - Card Title */
<h3 className="text-xl font-bold text-gray-900">
```

### Body Text
```jsx
/* Regular */
<p className="text-base text-gray-600">

/* Small */
<p className="text-sm text-gray-500">

/* Extra Small */
<p className="text-xs text-gray-400">
```

### Gradient Text
```jsx
<span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-bold">
```

---

## 📱 Mobile Optimization

### Touch Targets
- Minimum size: 44x44px (11rem)
- Buttons: 48px height minimum
- Sidebar menu items: 48px height

### Font Sizes (Mobile)
```css
/* Scale down on mobile */
text-2xl → text-xl
text-3xl → text-2xl
text-4xl → text-3xl
```

### Grid Layouts
```jsx
/* Mobile: 1 column, Desktop: 4 columns */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
```

---

## ✅ Implementation Checklist

### Global Updates Needed
- [ ] Update `/interview/new` with new layout
- [ ] Update `/interview/[id]` with new layout  
- [ ] Update `/interview/[id]/results` with new layout
- [ ] Update `/analytics` with new layout
- [ ] Update `/profile` with new layout
- [ ] Create responsive nav for landing page
- [ ] Add loading states with brand colors
- [ ] Add error states with brand colors
- [ ] Test all breakpoints
- [ ] Verify color contrast (WCAG AA)

### Component Library
- [x] Sidebar component created
- [x] AppLayout wrapper created
- [x] Dashboard updated with colors
- [ ] Update Button component variants
- [ ] Update Card component variants
- [ ] Update Badge component variants
- [ ] Create gradient utility classes

---

## 🎨 Quick CSS Classes

### Gradients
```css
/* Backgrounds */
.bg-gradient-primary {
  @apply bg-gradient-to-r from-blue-600 to-indigo-600;
}

.bg-gradient-secondary {
  @apply bg-gradient-to-r from-purple-500 to-pink-600;
}

.bg-gradient-success {
  @apply bg-gradient-to-r from-green-500 to-emerald-600;
}

/* Text */
.text-gradient-primary {
  @apply bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent;
}
```

### Shadows
```css
.shadow-glow-blue {
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
}

.shadow-glow-purple {
  box-shadow: 0 0 30px rgba(168, 85, 247, 0.3);
}
```

---

**Last Updated:** October 17, 2025  
**Status:** Dashboard Complete, Other Pages In Progress  
**Color Scheme:** Blue → Indigo → Purple Gradients  
**Layout:** Sidebar Navigation + Responsive Grid
