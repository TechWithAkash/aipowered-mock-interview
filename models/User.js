import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters'],
            maxlength: [50, 'Name cannot exceed 50 characters'],
        },
        email: {
            type: String,
            required: false, // Make optional for Clerk users
            lowercase: true,
            trim: true,
            match: [/^(\S+@\S+\.\S+)?$/, 'Please enter a valid email'], // Allow empty
            sparse: true, // Allow multiple null values
        },
        clerkId: {
            type: String,
            unique: true,
            sparse: true, // For Clerk integration
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters'],
            select: false, // Don't return password by default
        },
        role: {
            type: String,
            enum: ['candidate', 'admin'],
            default: 'candidate',
        },

        // Profile Information
        profile: {
            avatar: String,
            location: String,
            phone: String,
            bio: String,
            experience: {
                type: String,
                enum: ['0-1', '1-3', '3-5', '5-10', '10+'],
            },
            currentRole: String,
            targetRole: String,
        },

        // Skills and Expertise
        skills: [
            {
                name: String,
                level: {
                    type: String,
                    enum: ['novice', 'beginner', 'intermediate', 'advanced', 'expert'],
                    default: 'beginner',
                },
            },
        ],

        // Resume
        resume: {
            filename: String,
            url: String,
            uploadedAt: Date,
            parsedData: {
                skills: [String],
                experience: [String],
                education: [String],
            },
        },

        // Interview Preferences
        preferences: {
            interviewTypes: [String],
            categories: [String],
            defaultDifficulty: {
                type: String,
                enum: ['beginner', 'intermediate', 'advanced'],
                default: 'beginner',
            },
            defaultDuration: {
                type: Number,
                default: 30,
            },
            responseMode: {
                type: String,
                enum: ['text', 'voice', 'both'],
                default: 'text',
            },
        },

        // Statistics
        stats: {
            totalInterviews: {
                type: Number,
                default: 0,
            },
            completedInterviews: {
                type: Number,
                default: 0,
            },
            averageScore: {
                type: Number,
                default: 0,
            },
            totalTimePracticed: {
                type: Number,
                default: 0, // in minutes
            },
            currentStreak: {
                type: Number,
                default: 0,
            },
            lastInterviewDate: Date,
        },

        // Account Status
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        emailVerificationToken: String,
        emailVerificationExpires: Date,
        passwordResetToken: String,
        passwordResetExpires: Date,
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
UserSchema.index({ createdAt: -1 });

// Hash password before saving
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to compare passwords
UserSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get public profile
UserSchema.methods.toPublicProfile = function () {
    const userObject = this.toObject();
    delete userObject.password;
    delete userObject.emailVerificationToken;
    delete userObject.emailVerificationExpires;
    delete userObject.passwordResetToken;
    delete userObject.passwordResetExpires;
    return userObject;
};

export default mongoose.models.User || mongoose.model('User', UserSchema);
