# Database Schema Documentation

## Overview

The application uses MongoDB with Mongoose ODM. The database is organized into 4 main collections:

1. **Users** - User accounts and profiles
2. **Interviews** - Interview sessions and results
3. **QuestionBank** - Seed questions for interviews
4. **Analytics** - User performance analytics

---

## Collections

### 1. Users Collection

**Purpose**: Store user account information, profiles, and preferences.

**Schema Fields**:

#### Authentication & Account

- `name` (String, required) - User's full name
- `email` (String, required, unique) - Email address
- `password` (String, required) - Hashed password (bcrypt)
- `role` (String, enum) - 'candidate' or 'admin'
- `isEmailVerified` (Boolean) - Email verification status
- `isActive` (Boolean) - Account active status

#### Profile Information

- `profile.avatar` (String) - Avatar image URL
- `profile.location` (String) - User location
- `profile.phone` (String) - Phone number
- `profile.bio` (String) - Short bio
- `profile.experience` (String, enum) - '0-1', '1-3', '3-5', '5-10', '10+'
- `profile.currentRole` (String) - Current job title
- `profile.targetRole` (String) - Desired job title

#### Skills

- `skills` (Array) - Array of skill objects
  - `name` (String) - Skill name
  - `level` (String, enum) - 'novice', 'beginner', 'intermediate', 'advanced', 'expert'

#### Resume

- `resume.filename` (String) - Original filename
- `resume.url` (String) - Storage URL
- `resume.uploadedAt` (Date) - Upload timestamp
- `resume.parsedData` (Object) - Extracted resume data
  - `skills` (Array of Strings)
  - `experience` (Array of Strings)
  - `education` (Array of Strings)

#### Preferences

- `preferences.interviewTypes` (Array) - Preferred interview types
- `preferences.categories` (Array) - Preferred categories
- `preferences.defaultDifficulty` (String) - Default difficulty level
- `preferences.defaultDuration` (Number) - Default duration in minutes
- `preferences.responseMode` (String) - 'text', 'voice', or 'both'

#### Statistics

- `stats.totalInterviews` (Number) - Total interview count
- `stats.completedInterviews` (Number) - Completed count
- `stats.averageScore` (Number) - Average score
- `stats.totalTimePracticed` (Number) - Total time in minutes
- `stats.currentStreak` (Number) - Current practice streak
- `stats.lastInterviewDate` (Date) - Last interview date

**Indexes**:

- `email` (unique)
- `createdAt` (descending)

**Methods**:

- `comparePassword(candidatePassword)` - Compare hashed passwords
- `toPublicProfile()` - Return sanitized profile (no sensitive data)

---

### 2. Interviews Collection

**Purpose**: Store interview sessions, questions, answers, and evaluations.

**Schema Fields**:

#### Basic Info

- `userId` (ObjectId, ref: User) - Owner of interview
- `status` (String, enum) - 'not_started', 'in_progress', 'completed', 'abandoned'
- `startedAt` (Date) - Interview start time
- `completedAt` (Date) - Interview completion time

#### Configuration

- `config.type` (String, enum) - Interview type
- `config.category` (String) - Category
- `config.difficulty` (String, enum) - Difficulty level
- `config.duration` (Number) - Duration in minutes
- `config.questionCount` (Number) - Number of questions
- `config.responseMode` (String, enum) - Response mode

#### Questions (Array of Question objects)

- `text` (String) - Question text
- `order` (Number) - Question order
- `difficulty` (String) - Question difficulty
- `expectedAnswer` (String) - Expected answer
- `evaluationCriteria` (Array) - Evaluation criteria
- `answer` (Object)
  - `text` (String) - User's text answer
  - `audioUrl` (String) - Audio recording URL
  - `timeSpent` (Number) - Time in seconds
  - `submittedAt` (Date) - Submission timestamp
- `evaluation` (Object)
  - `score` (Number) - 0-100
  - `feedback.strengths` (Array) - Strong points
  - `feedback.weaknesses` (Array) - Weak points
  - `feedback.suggestions` (Array) - Improvement tips
  - `detailedAnalysis` (String) - Detailed feedback
  - `keywordMatch` (Number) - Keyword match percentage
  - `evaluatedAt` (Date) - Evaluation timestamp

#### Current State

- `currentQuestionIndex` (Number) - Current question (for in-progress)

#### Overall Scores

- `scores.overall` (Number) - Overall score 0-100
- `scores.technical` (Number) - Technical knowledge score
- `scores.communication` (Number) - Communication score
- `scores.problemSolving` (Number) - Problem-solving score
- `scores.timeManagement` (Number) - Time management score

#### Final Feedback

- `feedback.summary` (String) - Overall summary
- `feedback.strengths` (Array) - Top strengths
- `feedback.weaknesses` (Array) - Areas to improve
- `feedback.recommendations` (Array) - Learning recommendations
  - `topic` (String)
  - `description` (String)
  - `resources` (Array) - Links to articles, videos, courses
- `feedback.readinessLevel` (String, enum) - Interview readiness
- `feedback.estimatedImprovementTime` (String) - Time to improve

#### Performance Metrics

- `metrics.totalTimeSpent` (Number) - Total time in seconds
- `metrics.averageQuestionTime` (Number) - Average time per question
- `metrics.questionsAnswered` (Number) - Answered count
- `metrics.questionsSkipped` (Number) - Skipped count
- `metrics.completionRate` (Number) - Completion percentage

#### AI Context

- `context.userProfile` (String) - User profile summary
- `context.previousAnswers` (Array) - Recent answers
- `context.adaptiveLevel` (Number) - Difficulty adjustment (-2 to +2)

**Indexes**:

- `userId` + `createdAt` (compound, descending)
- `status` + `userId` (compound)
- `config.type` + `config.category` (compound)

**Methods**:

- `calculateScores()` - Calculate all dimension scores
- `calculateMetrics()` - Calculate performance metrics

**Virtuals**:

- `isOvertime` - Boolean if interview exceeded duration

---

### 3. QuestionBank Collection

**Purpose**: Store seed and admin-created questions for interviews.

**Schema Fields**:

- `text` (String, required) - Question text
- `type` (String, enum, required) - Interview type
- `category` (String, required) - Category
- `difficulty` (String, enum, required) - Difficulty level
- `modelAnswer` (String) - Expected/model answer
- `evaluationCriteria` (Object)
  - `keyPoints` (Array) - Key points to cover
  - `requiredConcepts` (Array) - Must-mention concepts
  - `optionalConcepts` (Array) - Nice-to-have concepts
  - `commonMistakes` (Array) - Common errors
- `followUpQuestions` (Array) - Follow-up questions
- `hints` (Array) - Hints for beginners
- `tags` (Array) - Tags for filtering
- `stats` (Object)
  - `timesUsed` (Number) - Usage count
  - `averageScore` (Number) - Average score
  - `lastUsed` (Date) - Last use timestamp
- `createdBy` (ObjectId, ref: User) - Creator
- `isActive` (Boolean) - Active status
- `source` (String, enum) - 'seed', 'ai-generated', 'admin-created'

**Indexes**:

- `type` + `category` + `difficulty` (compound)
- `tags`
- `isActive`

---

### 4. Analytics Collection

**Purpose**: Aggregate and track user performance over time.

**Schema Fields**:

#### Overall Statistics

- `userId` (ObjectId, ref: User, unique) - User reference
- `overall.totalInterviews` (Number) - Total count
- `overall.completedInterviews` (Number) - Completed count
- `overall.abandonedInterviews` (Number) - Abandoned count
- `overall.totalQuestionsAnswered` (Number) - Questions answered
- `overall.totalTimePracticed` (Number) - Total time in minutes
- `overall.averageScore` (Number) - Average score
- `overall.highestScore` (Number) - Best score
- `overall.lowestScore` (Number) - Worst score
- `overall.currentStreak` (Number) - Current streak days
- `overall.longestStreak` (Number) - Longest streak

#### By Interview Type (Array)

- `type` (String) - Interview type
- `count` (Number) - Count
- `averageScore` (Number) - Average score
- `totalTime` (Number) - Total time
- `lastAttempt` (Date) - Last attempt date

#### By Category (Array)

- `category` (String) - Category name
- `count` (Number) - Count
- `averageScore` (Number) - Average score
- `improvement` (Number) - Improvement percentage
- `lastAttempt` (Date) - Last attempt date

#### By Difficulty

- `byDifficulty.beginner` (Object) - Beginner stats
- `byDifficulty.intermediate` (Object) - Intermediate stats
- `byDifficulty.advanced` (Object) - Advanced stats
  - Each has: `count`, `averageScore`

#### Score History (Array, max 100 entries)

- `date` (Date) - Interview date
- `score` (Number) - Score achieved
- `interviewId` (ObjectId) - Interview reference

#### Skill Progress (Array)

- `skill` (String) - Skill name
- `level` (String, enum) - Current level
- `questionsAnswered` (Number) - Questions count
- `averageScore` (Number) - Average score
- `lastPracticed` (Date) - Last practice date
- `improvement` (Number) - Improvement percentage

#### Strengths & Weaknesses

- `strengths` (Array)
  - `area` (String), `score` (Number), `frequency` (Number)
- `weaknesses` (Array)
  - `area` (String), `score` (Number), `frequency` (Number), `lastImprovement` (Date)

#### Practice Patterns

- `practicePatterns.preferredTime` (String) - Preferred time of day
- `practicePatterns.preferredDays` (Array) - Preferred days
- `practicePatterns.averageSessionDuration` (Number)
- `practicePatterns.consistency` (Number) - 0-100 score

#### Achievements (Array)

- `type` (String, enum) - Achievement type
- `unlockedAt` (Date) - Unlock timestamp
- `category` (String) - Related category (if any)

**Indexes**:

- `userId` (unique)

**Methods**:

- `updateAfterInterview(interview)` - Update all stats after an interview

---

## Relationships

```
User (1) ←→ (Many) Interview
User (1) ←→ (1) Analytics
User (1) ←→ (Many) QuestionBank (created questions)
Interview (Many) ←→ (Many) QuestionBank (references)
```

---

## Database Operations

### Connection

- Use `connectDB()` from `lib/db.js`
- Implements connection caching for serverless
- Auto-reconnects on connection loss

### Seeding

- Run `node scripts/seed.js` to populate QuestionBank
- Seeds 12 sample questions across all categories

### Indexes

All required indexes are defined in schemas and created automatically.

---

## Best Practices

1. **Always use `select: false` for sensitive fields** (passwords, tokens)
2. **Use lean() for read-only queries** to improve performance
3. **Implement pagination** for large result sets
4. **Use aggregation pipelines** for complex analytics queries
5. **Index frequently queried fields**
6. **Keep score history limited** (max 100 entries) to avoid document bloat
7. **Use transactions** for critical multi-document updates
8. **Validate data at schema level** with Mongoose validators

---

## Migration Notes

If you need to modify schemas:

1. Create a migration script in `scripts/migrations/`
2. Update the schema
3. Run migration on production data
4. Update documentation
