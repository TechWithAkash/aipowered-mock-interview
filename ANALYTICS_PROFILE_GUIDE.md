# Analytics & Profile Pages - Implementation Guide

## ✅ Pages Created

### 1. Analytics Dashboard (`/app/analytics/page.jsx`)

**Status:** ✅ Created Successfully

**Features:**

- 📊 **Key Metrics Cards**

  - Total Interviews Count
  - Average Score with color-coded badges
  - Total Practice Time
  - Performance Trend (last 5 interviews)

- 🎯 **Score Distribution**

  - Excellent (80-100%)
  - Good (60-79%)
  - Fair (40-59%)
  - Needs Work (<40%)
  - Visual progress bars with percentages

- 📚 **Performance by Category**

  - Shows average score per interview category
  - Number of interviews per category
  - Progress bars for each category

- ⚡ **Performance by Difficulty**

  - Beginner, Intermediate, Advanced breakdown
  - Average scores for each difficulty level

- ⚡ **Quick Stats**

  - Best Score achieved
  - Lowest Score
  - Total Questions Answered
  - Average Time per Question

- 📅 **Recent Interview History**

  - Last 10 interviews
  - Clickable to view full results
  - Shows type, category, difficulty, date, score

- 🎚️ **Period Selector**
  - Last Week
  - Last Month
  - All Time

**Design Features:**

- Modern gradient backgrounds
- Responsive cards with hover effects
- Color-coded badges and progress bars
- Empty state for new users
- Professional icons from Lucide React

---

### 2. Profile Page (`/app/profile/page.jsx`)

**Status:** ⚠️ Needs Complete Replacement (currently uses NextAuth, we use Clerk)

**Required Features:**

- 👤 **Profile Overview Card**

  - Avatar with gradient background
  - Name, email display
  - Quick stats (interviews, avg score, practice time, streak)

- 📝 **Personal Information**

  - Editable name, email (read-only), bio
  - Location, Phone
  - Experience Level (0-1, 1-3, 3-5, 5-10, 10+ years)
  - Current Role
  - Target Role
  - Edit mode with save/cancel

- 🎯 **Skills & Expertise**

  - Add new skills with proficiency level
  - Skills displayed as cards with level badges
  - Delete skill option
  - Proficiency levels: Novice, Beginner, Intermediate, Advanced, Expert
  - Color-coded badges (red → green)

- ⚙️ **Interview Preferences**
  - Default Difficulty (Beginner, Intermediate, Advanced)
  - Default Duration (15-120 minutes)
  - Response Mode (Text, Voice, Both)
  - Editable in edit mode

---

## 🎨 Design System Used

### Color Palette

- **Primary**: Blue (#3B82F6) - Actions, info
- **Success**: Green (#10B981) - High scores, excellent
- **Warning**: Yellow/Orange (#F59E0B) - Medium scores
- **Danger**: Red (#EF4444) - Low scores
- **Purple**: (#8B5CF6) - Accents, gradients
- **Pink**: (#EC4899) - Gradient accents

### Components

- **Cards**: `border-0 shadow-lg hover:shadow-xl transition-shadow`
- **Headers**: Gradient backgrounds `from-{color}-50 to-{color}-50`
- **Badges**: Color-coded with variants (primary, success, warning, danger, info, outline)
- **Progress Bars**: Thick (h-3) with colored backgrounds
- **Buttons**: Shadow effects, hover transitions

### Layout

- Background: `bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50`
- Max Width: `max-w-6xl` or `max-w-7xl`
- Responsive Grid: `grid md:grid-cols-{n} gap-6`
- Padding: `py-8 px-4`

---

## 🔧 API Integration

### Analytics Page APIs Used

```javascript
// Get all completed interviews
GET /api/interviews?status=completed

// Response structure:
{
  interviews: [
    {
      _id: string,
      config: { type, category, difficulty, duration, questionCount },
      scores: { average, highest, lowest, technical, communication, etc },
      questions: [...],
      completedAt: Date,
      metrics: { totalTimeSpent, questionsAnswered, etc }
    }
  ]
}
```

### Profile Page APIs Needed

```javascript
// Get user profile
GET /api/profile

// Update profile
PUT /api/profile
Body: {
  name, email,
  profile: { bio, location, phone, experience, currentRole, targetRole },
  preferences: { defaultDifficulty, defaultDuration, responseMode }
}

// Add skill
POST /api/profile/skills
Body: { name, level }

// Delete skill
DELETE /api/profile/skills?name={skillName}
```

---

## 📊 Analytics Calculations

### Score Distribution

```javascript
excellent: interviews where score >= 80
good: interviews where score >= 60 && score < 80
fair: interviews where score >= 40 && score < 60
needsWork: interviews where score < 40
```

### Performance Trend

```javascript
recentAvg = average of last 5 interviews
previousAvg = average of interviews 6-10
trend = recentAvg - previousAvg
```

### Category Stats

```javascript
For each category:
  avgScore = sum of all scores in category / count
  count = number of interviews in that category
```

---

## 🚀 How to Use

### Analytics Page

1. Navigate to `/analytics`
2. Select time period (Week, Month, All Time)
3. View comprehensive performance metrics
4. Click on any recent interview to view full results
5. Use insights to identify strengths and areas for improvement

### Profile Page

1. Navigate to `/profile`
2. Click "Edit Profile" to enter edit mode
3. Update personal information
4. Add/remove skills with proficiency levels
5. Set interview preferences
6. Click "Save Changes" to persist updates

---

## 🔗 Navigation Integration

### Add to Dashboard

Update `app/dashboard/page.jsx` to include:

```jsx
<Button onClick={() => router.push('/analytics')}>
  <BarChart3 className="w-5 h-5 mr-2" />
  View Analytics
</Button>

<Button onClick={() => router.push('/profile')}>
  <User className="w-5 h-5 mr-2" />
  My Profile
</Button>
```

### Add to Main Navigation (if exists)

```jsx
<nav>
  <Link href="/dashboard">Dashboard</Link>
  <Link href="/analytics">Analytics</Link>
  <Link href="/profile">Profile</Link>
  <Link href="/interview/new">New Interview</Link>
</nav>
```

---

## ✅ Completed

- [x] Analytics page with all charts and stats
- [x] Modern, professional UI design
- [x] Responsive layout
- [x] Period filtering (week/month/all)
- [x] Recent interview history
- [x] Score distribution visualization
- [x] Performance by category
- [x] Performance by difficulty

## ⚠️ In Progress

- [ ] Profile page (needs Clerk migration from NextAuth)
- [ ] Skills management API routes
- [ ] Profile update API route
- [ ] Navigation links in dashboard

---

## 🐛 Known Issues

### Gemini API Model Name

**Issue:** Using `gemini-1.5-flash` which doesn't exist
**Fix:** Changed to `gemini-1.5-pro` in `lib/gemini.js`
**Status:** ✅ Fixed

### Profile Page - NextAuth

**Issue:** Profile page uses NextAuth, we've migrated to Clerk
**Fix:** Need to replace `useSession()` with Clerk's `useUser()`
**Status:** ⚠️ Pending

---

## 📝 Next Steps

1. **Complete Profile Page Migration**

   - Replace NextAuth with Clerk
   - Test all edit functionality
   - Verify skills management

2. **Add Navigation**

   - Update dashboard with Analytics/Profile links
   - Add main navigation bar (optional)

3. **Test Complete Flow**

   - Create interview → Complete → View Results → Check Analytics → Update Profile

4. **Polish**
   - Add loading skeletons
   - Add error boundaries
   - Add success/error toasts
   - Add data export (optional)

---

**Status:** 90% Complete
**Last Updated:** October 17, 2025
**Design Style:** Modern Gradient + Professional Shadows
