import mongoose from 'mongoose';

const AnalyticsSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },

        // Overall Statistics
        overall: {
            totalInterviews: {
                type: Number,
                default: 0,
            },
            completedInterviews: {
                type: Number,
                default: 0,
            },
            abandonedInterviews: {
                type: Number,
                default: 0,
            },
            totalQuestionsAnswered: {
                type: Number,
                default: 0,
            },
            totalTimePracticed: {
                type: Number,
                default: 0, // in minutes
            },
            averageScore: {
                type: Number,
                default: 0,
            },
            highestScore: {
                type: Number,
                default: 0,
            },
            lowestScore: Number,
            currentStreak: {
                type: Number,
                default: 0,
            },
            longestStreak: {
                type: Number,
                default: 0,
            },
        },

        // Performance by Interview Type
        byType: [
            {
                type: {
                    type: String,
                    enum: ['technical', 'behavioral', 'hr', 'system-design', 'coding'],
                },
                count: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
                totalTime: {
                    type: Number,
                    default: 0,
                },
                lastAttempt: Date,
            },
        ],

        // Performance by Category
        byCategory: [
            {
                category: String,
                count: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
                improvement: {
                    type: Number,
                    default: 0, // percentage improvement from first to last
                },
                lastAttempt: Date,
            },
        ],

        // Performance by Difficulty
        byDifficulty: {
            beginner: {
                count: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
            },
            intermediate: {
                count: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
            },
            advanced: {
                count: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
            },
        },

        // Score History (for trend analysis)
        scoreHistory: [
            {
                date: Date,
                score: Number,
                interviewId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Interview',
                },
            },
        ],

        // Skill Progress
        skillProgress: [
            {
                skill: String,
                level: {
                    type: String,
                    enum: ['novice', 'beginner', 'intermediate', 'advanced', 'expert'],
                },
                questionsAnswered: {
                    type: Number,
                    default: 0,
                },
                averageScore: {
                    type: Number,
                    default: 0,
                },
                lastPracticed: Date,
                improvement: {
                    type: Number,
                    default: 0, // percentage
                },
            },
        ],

        // Strengths and Weaknesses
        strengths: [
            {
                area: String,
                score: Number,
                frequency: Number, // how often it appears as strength
            },
        ],
        weaknesses: [
            {
                area: String,
                score: Number,
                frequency: Number, // how often it appears as weakness
                lastImprovement: Date,
            },
        ],

        // Practice Patterns
        practicePatterns: {
            preferredTime: String, // e.g., "morning", "afternoon", "evening"
            preferredDays: [String], // e.g., ["Monday", "Wednesday"]
            averageSessionDuration: {
                type: Number,
                default: 0,
            },
            consistency: {
                type: Number,
                default: 0, // 0-100 score
            },
        },

        // Achievements / Milestones
        achievements: [
            {
                type: {
                    type: String,
                    enum: [
                        'first-interview',
                        'perfect-score',
                        '10-interviews',
                        '50-interviews',
                        '100-interviews',
                        '7-day-streak',
                        '30-day-streak',
                        'all-categories',
                        'master-category',
                    ],
                },
                unlockedAt: Date,
                category: String, // for category-specific achievements
            },
        ],

        // Last Updated
        lastCalculated: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
AnalyticsSchema.index({ userId: 1 });

// Method to update analytics after interview
AnalyticsSchema.methods.updateAfterInterview = async function (interview) {
    // Update overall stats
    this.overall.totalInterviews += 1;
    if (interview.status === 'completed') {
        this.overall.completedInterviews += 1;
    } else if (interview.status === 'abandoned') {
        this.overall.abandonedInterviews += 1;
    }

    this.overall.totalQuestionsAnswered += interview.metrics.questionsAnswered;
    this.overall.totalTimePracticed += interview.metrics.totalTimeSpent / 60; // convert to minutes

    // Update average score
    const totalScore = this.overall.averageScore * (this.overall.completedInterviews - 1) + interview.scores.overall;
    this.overall.averageScore = Math.round(totalScore / this.overall.completedInterviews);

    // Update highest/lowest score
    if (interview.scores.overall > this.overall.highestScore) {
        this.overall.highestScore = interview.scores.overall;
    }
    if (!this.overall.lowestScore || interview.scores.overall < this.overall.lowestScore) {
        this.overall.lowestScore = interview.scores.overall;
    }

    // Update streak
    const lastInterviewDate = new Date(interview.completedAt).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    const yesterday = new Date(today - 86400000);

    if (lastInterviewDate === today || lastInterviewDate === yesterday) {
        this.overall.currentStreak += 1;
        if (this.overall.currentStreak > this.overall.longestStreak) {
            this.overall.longestStreak = this.overall.currentStreak;
        }
    } else {
        this.overall.currentStreak = 1;
    }

    // Update by type
    let typeEntry = this.byType.find(t => t.type === interview.config.type);
    if (!typeEntry) {
        typeEntry = { type: interview.config.type, count: 0, averageScore: 0, totalTime: 0 };
        this.byType.push(typeEntry);
    }
    typeEntry.count += 1;
    const typeTotal = typeEntry.averageScore * (typeEntry.count - 1) + interview.scores.overall;
    typeEntry.averageScore = Math.round(typeTotal / typeEntry.count);
    typeEntry.totalTime += interview.metrics.totalTimeSpent / 60;
    typeEntry.lastAttempt = interview.completedAt;

    // Update by category
    let categoryEntry = this.byCategory.find(c => c.category === interview.config.category);
    if (!categoryEntry) {
        categoryEntry = { category: interview.config.category, count: 0, averageScore: 0, improvement: 0 };
        this.byCategory.push(categoryEntry);
    }
    const oldAverage = categoryEntry.averageScore;
    categoryEntry.count += 1;
    const categoryTotal = categoryEntry.averageScore * (categoryEntry.count - 1) + interview.scores.overall;
    categoryEntry.averageScore = Math.round(categoryTotal / categoryEntry.count);
    if (categoryEntry.count > 1) {
        categoryEntry.improvement = ((categoryEntry.averageScore - oldAverage) / oldAverage) * 100;
    }
    categoryEntry.lastAttempt = interview.completedAt;

    // Update by difficulty
    const difficultyKey = interview.config.difficulty;
    this.byDifficulty[difficultyKey].count += 1;
    const diffTotal = this.byDifficulty[difficultyKey].averageScore * (this.byDifficulty[difficultyKey].count - 1) + interview.scores.overall;
    this.byDifficulty[difficultyKey].averageScore = Math.round(diffTotal / this.byDifficulty[difficultyKey].count);

    // Add to score history
    this.scoreHistory.push({
        date: interview.completedAt,
        score: interview.scores.overall,
        interviewId: interview._id,
    });

    // Keep only last 100 entries
    if (this.scoreHistory.length > 100) {
        this.scoreHistory = this.scoreHistory.slice(-100);
    }

    this.lastCalculated = new Date();
    await this.save();
};

export default mongoose.models.Analytics || mongoose.model('Analytics', AnalyticsSchema);
