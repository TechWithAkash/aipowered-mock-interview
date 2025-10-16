import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
    },
    order: {
        type: Number,
        required: true,
    },
    difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
    },
    expectedAnswer: String,
    evaluationCriteria: [String],

    // User's Response
    answer: {
        text: String,
        audioUrl: String,
        timeSpent: Number, // in seconds
        submittedAt: Date,
    },

    // AI Evaluation
    evaluation: {
        score: {
            type: Number,
            min: 0,
            max: 100,
        },
        feedback: {
            strengths: [String],
            weaknesses: [String],
            suggestions: [String],
        },
        detailedAnalysis: String,
        keywordMatch: Number, // percentage
        evaluatedAt: Date,
    },
});

const InterviewSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        // Interview Configuration
        config: {
            type: {
                type: String,
                enum: ['technical', 'behavioral', 'hr', 'system-design', 'coding'],
                required: true,
            },
            category: {
                type: String,
                required: true,
            },
            difficulty: {
                type: String,
                enum: ['beginner', 'intermediate', 'advanced'],
                required: true,
            },
            duration: {
                type: Number, // in minutes
                required: true,
            },
            questionCount: {
                type: Number,
                required: true,
            },
            responseMode: {
                type: String,
                enum: ['text', 'voice', 'both'],
                default: 'text',
            },
        },

        // Interview Status
        status: {
            type: String,
            enum: ['not_started', 'in_progress', 'completed', 'abandoned'],
            default: 'not_started',
        },

        // Timestamps
        startedAt: Date,
        completedAt: Date,

        // Questions and Answers
        questions: [QuestionSchema],

        // Current Question (for in-progress interviews)
        currentQuestionIndex: {
            type: Number,
            default: 0,
        },

        // Overall Scoring
        scores: {
            overall: {
                type: Number,
                default: 0,
                min: 0,
                max: 100,
            },
            technical: {
                type: Number,
                default: 0,
                min: 0,
                max: 100,
            },
            communication: {
                type: Number,
                default: 0,
                min: 0,
                max: 100,
            },
            problemSolving: {
                type: Number,
                default: 0,
                min: 0,
                max: 100,
            },
            timeManagement: {
                type: Number,
                default: 0,
                min: 0,
                max: 100,
            },
        },

        // Final Feedback
        feedback: {
            summary: String,
            strengths: [String],
            weaknesses: [String],
            recommendations: [
                {
                    topic: String,
                    description: String,
                    resources: [
                        {
                            title: String,
                            url: String,
                            type: {
                                type: String,
                                enum: ['article', 'video', 'course', 'book'],
                            },
                        },
                    ],
                },
            ],
            readinessLevel: {
                type: String,
                enum: ['not-ready', 'needs-practice', 'ready', 'well-prepared'],
            },
            estimatedImprovementTime: String, // e.g., "2-3 weeks"
        },

        // AI-Generated Comprehensive Feedback
        comprehensiveFeedback: {
            overallPerformance: String,
            strengths: [String],
            areasForImprovement: [String],
            recommendations: [String],
            generatedAt: Date,
        },

        // Performance Metrics
        metrics: {
            totalTimeSpent: {
                type: Number,
                default: 0, // in seconds
            },
            averageQuestionTime: Number,
            questionsAnswered: {
                type: Number,
                default: 0,
            },
            questionsSkipped: {
                type: Number,
                default: 0,
            },
            completionRate: {
                type: Number,
                default: 0, // percentage
            },
        },

        // Context for AI
        context: {
            userProfile: String,
            previousAnswers: [String],
            adaptiveLevel: {
                type: Number,
                default: 0, // -2 (easier) to +2 (harder)
            },
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for faster queries
InterviewSchema.index({ userId: 1, createdAt: -1 });
InterviewSchema.index({ status: 1, userId: 1 });
InterviewSchema.index({ 'config.type': 1, 'config.category': 1 });

// Virtual for duration check
InterviewSchema.virtual('isOvertime').get(function () {
    if (!this.startedAt) return false;
    const elapsed = (Date.now() - this.startedAt.getTime()) / 1000 / 60; // minutes
    return elapsed > this.config.duration;
});

// Method to calculate scores
InterviewSchema.methods.calculateScores = function () {
    const answered = this.questions.filter(q => q.evaluation?.score !== undefined);

    if (answered.length === 0) {
        return {
            overall: 0,
            technical: 0,
            communication: 0,
            problemSolving: 0,
            timeManagement: 0,
        };
    }

    const overall = answered.reduce((sum, q) => sum + q.evaluation.score, 0) / answered.length;

    // Calculate dimension scores based on answer quality
    const technical = overall; // Simplified - can be more complex
    const communication = Math.min(100, overall + 5); // Slightly higher for good communicators
    const problemSolving = overall;

    // Time management based on time spent per question
    const avgTime = answered.reduce((sum, q) => sum + (q.answer?.timeSpent || 0), 0) / answered.length;
    const expectedTime = (this.config.duration * 60) / this.config.questionCount;
    const timeManagement = Math.max(0, Math.min(100, 100 - Math.abs(avgTime - expectedTime) * 2));

    // Calculate highest and lowest scores
    const allScores = answered.map(q => q.evaluation.score);
    const highest = Math.max(...allScores);
    const lowest = Math.min(...allScores);

    return {
        overall: Math.round(overall),
        average: Math.round(overall), // Add average field for compatibility
        highest: Math.round(highest),
        lowest: Math.round(lowest),
        technical: Math.round(technical),
        communication: Math.round(communication),
        problemSolving: Math.round(problemSolving),
        timeManagement: Math.round(timeManagement),
    };
};

// Method to calculate metrics
InterviewSchema.methods.calculateMetrics = function () {
    const answered = this.questions.filter(q => q.answer?.text || q.answer?.audioUrl);
    const totalTime = answered.reduce((sum, q) => sum + (q.answer?.timeSpent || 0), 0);

    return {
        totalTimeSpent: totalTime,
        averageQuestionTime: answered.length > 0 ? totalTime / answered.length : 0,
        questionsAnswered: answered.length,
        questionsSkipped: this.questions.length - answered.length,
        completionRate: this.questions.length > 0 ? (answered.length / this.questions.length) * 100 : 0,
    };
};

export default mongoose.models.Interview || mongoose.model('Interview', InterviewSchema);
