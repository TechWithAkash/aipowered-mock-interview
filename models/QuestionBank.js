import mongoose from 'mongoose';

const QuestionBankSchema = new mongoose.Schema(
    {
        // Question Content
        text: {
            type: String,
            required: true,
        },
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

        // Expected Answer / Model Answer
        modelAnswer: {
            type: String,
        },

        // Evaluation Criteria
        evaluationCriteria: {
            keyPoints: [String],
            requiredConcepts: [String],
            optionalConcepts: [String],
            commonMistakes: [String],
        },

        // Follow-up Questions
        followUpQuestions: [String],

        // Hints (for beginner level)
        hints: [String],

        // Tags for better filtering
        tags: [String],

        // Usage Statistics
        stats: {
            timesUsed: {
                type: Number,
                default: 0,
            },
            averageScore: {
                type: Number,
                default: 0,
            },
            lastUsed: Date,
        },

        // Meta
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        source: {
            type: String,
            enum: ['seed', 'ai-generated', 'admin-created'],
            default: 'seed',
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
QuestionBankSchema.index({ type: 1, category: 1, difficulty: 1 });
QuestionBankSchema.index({ tags: 1 });
QuestionBankSchema.index({ isActive: 1 });

export default mongoose.models.QuestionBank || mongoose.model('QuestionBank', QuestionBankSchema);
