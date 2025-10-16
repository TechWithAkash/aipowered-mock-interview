# 🎨 UI Design System - InterviewAI

## Color Palette

### Primary Colors

```
Violet 500:  #8b5cf6  ███████  Main brand color
Fuchsia 500: #d946ef  ███████  Secondary brand color
Pink 400:    #f472b6  ███████  Accent color
```

### Background Colors

```
Slate 950:   #020617  ███████  Main background (dark)
Slate 900:   #0f172a  ███████  Secondary background (dark)
Slate 800:   #1e293b  ███████  Tertiary background (dark)
```

### Text Colors

```
White:       #ffffff  ███████  Primary text (dark theme)
Slate 400:   #94a3b8  ███████  Secondary text (dark theme)
Slate 300:   #cbd5e1  ███████  Muted text (dark theme)
```

### Accent Colors

```
Blue 500:    #3b82f6  ███████  Information
Cyan 500:    #06b6d4  ███████  Highlight
Green 500:   #10b981  ███████  Success
Orange 500:  #f97316  ███████  Warning
Red 500:     #ef4444  ███████  Error
```

---

## Gradients

### Primary Gradient (Most Used)

```css
background: linear-gradient(to right, #8b5cf6, #d946ef);
/* Violet → Fuchsia */
```

### Secondary Gradient

```css
background: linear-gradient(to bottom right, #8b5cf6, #d946ef, #f472b6);
/* Violet → Fuchsia → Pink */
```

### Success Gradient

```css
background: linear-gradient(to right, #10b981, #059669);
/* Green → Emerald */
```

---

## Typography

### Headings

```css
h1: text-6xl font-bold (3.75rem / 60px)
h2: text-4xl font-bold (2.25rem / 36px)
h3: text-xl font-bold (1.25rem / 20px)
```

### Body Text

```css
Large:  text-xl (1.25rem / 20px)
Normal: text-base (1rem / 16px)
Small:  text-sm (0.875rem / 14px)
```

### Font Weights

```css
Bold:      font-bold (700)
Semibold:  font-semibold (600)
Medium:    font-medium (500)
Normal:    font-normal (400)
```

---

## Spacing System

### Padding

```
p-2:  0.5rem (8px)
p-4:  1rem (16px)
p-6:  1.5rem (24px)
p-8:  2rem (32px)
p-12: 3rem (48px)
```

### Margin

```
mb-2:  0.5rem (8px)
mb-4:  1rem (16px)
mb-6:  1.5rem (24px)
mb-8:  2rem (32px)
mb-16: 4rem (64px)
```

### Gap

```
gap-2: 0.5rem (8px)
gap-4: 1rem (16px)
gap-6: 1.5rem (24px)
gap-8: 2rem (32px)
```

---

## Border Radius

```
rounded-lg:   0.5rem (8px)   - Small elements
rounded-xl:   0.75rem (12px) - Buttons, cards
rounded-2xl:  1rem (16px)    - Large cards
rounded-3xl:  1.5rem (24px)  - Hero sections
rounded-full: 9999px         - Circular elements
```

---

## Shadows

### Box Shadow

```css
shadow-sm:  0 1px 2px rgba(0,0,0,0.05)
shadow-md:  0 4px 6px rgba(0,0,0,0.1)
shadow-lg:  0 10px 15px rgba(0,0,0,0.1)
shadow-xl:  0 20px 25px rgba(0,0,0,0.1)
shadow-2xl: 0 25px 50px rgba(0,0,0,0.25)
```

### Glow Effects

```css
.glow-violet {
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.glow-fuchsia {
  box-shadow: 0 0 20px rgba(217, 70, 239, 0.5);
}
```

---

## Components

### Button Styles

#### Primary Button

```jsx
<button className="px-8 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-violet-500/50 transition-all">
  Get Started
</button>
```

#### Secondary Button

```jsx
<button className="px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all">
  Learn More
</button>
```

#### Ghost Button

```jsx
<button className="px-6 py-2 text-slate-300 hover:text-white transition-colors">
  Sign In
</button>
```

### Card Styles

#### Feature Card

```jsx
<div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
  {/* Content */}
</div>
```

#### Stats Card

```jsx
<div className="bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-3xl p-12">
  {/* Stats */}
</div>
```

### Icon Container

```jsx
<div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
  <Icon className="w-7 h-7 text-white" />
</div>
```

---

## Animations

### Fade In

```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Pulse Glow

```css
@keyframes pulse-glow {
  0%,
  100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.6);
  }
}
```

### Gradient Shift

```css
@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
```

---

## Responsive Breakpoints

```
Mobile:  < 640px
Tablet:  640px - 1024px
Desktop: > 1024px
```

### Usage

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Responsive grid */}
</div>
```

---

## Glassmorphism

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

### Usage

```jsx
<nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
  {/* Navigation */}
</nav>
```

---

## Hover Effects

### Lift Effect

```jsx
<div className="hover:transform hover:-translate-y-1 transition-transform">
  {/* Content lifts on hover */}
</div>
```

### Glow Effect

```jsx
<button className="hover:shadow-2xl hover:shadow-violet-500/50 transition-shadow">
  {/* Button glows on hover */}
</button>
```

### Scale Effect

```jsx
<div className="hover:scale-105 transition-transform">
  {/* Content scales on hover */}
</div>
```

---

## Transitions

### Standard

```css
transition-all: all 0.3s ease;
```

### Smooth

```css
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### Fast

```css
transition-colors: color 0.15s ease;
```

---

## Usage Examples

### Hero Section

```jsx
<div className="relative overflow-hidden">
  {/* Gradient orbs */}
  <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl"></div>

  {/* Content */}
  <h1 className="text-6xl font-bold text-white">
    Master Your
    <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 text-transparent bg-clip-text">
      Next Interview
    </span>
  </h1>
</div>
```

### Feature Card

```jsx
<div className="group bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50">
  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mb-6">
    <Icon className="w-7 h-7 text-white" />
  </div>
  <h3 className="text-xl font-bold text-white mb-3">Feature Title</h3>
  <p className="text-slate-400">Feature description</p>
</div>
```

---

## CSS Variables

```css
:root {
  /* Dark Theme */
  --dark-bg-primary: #020617;
  --dark-bg-secondary: #0f172a;
  --dark-text-primary: #ffffff;
  --dark-text-secondary: #94a3b8;

  /* Brand Colors */
  --violet-500: #8b5cf6;
  --fuchsia-500: #d946ef;
  --pink-400: #f472b6;

  /* Gradients */
  --gradient-primary: linear-gradient(
    to right,
    var(--violet-500),
    var(--fuchsia-500)
  );
}
```

---

## Accessibility

### Focus States

```css
button:focus-visible {
  outline: 2px solid var(--violet-500);
  outline-offset: 2px;
  border-radius: 0.375rem;
}
```

### Color Contrast

- White on Violet: ✅ AAA
- White on Slate-950: ✅ AAA
- Slate-400 on Slate-950: ✅ AA

---

**Last Updated:** October 17, 2025
**Version:** 1.0.0
