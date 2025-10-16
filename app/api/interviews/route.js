import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import Interview from '@/models/Interview';
import { generateQuestion } from '@/lib/gemini';

// Create new interview
export async function POST(request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const config = await request.json();

        // Validate required fields
        if (!config.type || !config.category || !config.difficulty) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        await connectDB();

        // Get or create user in MongoDB (Clerk user ID mapping)
        let user = await User.findOne({ clerkId: userId });
        if (!user) {
            // Create user record if doesn't exist
            user = await User.create({
                clerkId: userId,
                name: 'User', // Will be updated from Clerk data
                password: 'clerk-auth', // Not used with Clerk
                role: 'candidate',
            });
        }

        // Generate first question
        const questionResult = await generateQuestion(config, {
            userProfile: user.profile?.bio || '',
            adaptiveLevel: 0,
        });

        const firstQuestion = questionResult.success
            ? questionResult.question
            : questionResult.fallback;

        // Create interview
        const interview = await Interview.create({
            userId: user._id,
            config: {
                type: config.type,
                category: config.category,
                difficulty: config.difficulty,
                duration: config.duration || 30,
                questionCount: config.questionCount || 10,
                responseMode: config.responseMode || 'text',
            },
            status: 'not_started',
            questions: [
                {
                    text: firstQuestion.text,
                    order: 1,
                    difficulty: firstQuestion.difficulty,
                    expectedAnswer: firstQuestion.expectedAnswer,
                    evaluationCriteria: firstQuestion.evaluationCriteria?.keyPoints || [],
                },
            ],
            currentQuestionIndex: 0,
        });

        return NextResponse.json({
            success: true,
            interview: {
                _id: interview._id,
                config: interview.config,
                status: interview.status,
                currentQuestion: interview.questions[0],
            },
        }, { status: 201 });

    } catch (error) {
        console.error('Create interview error:', error);
        return NextResponse.json(
            { error: 'Failed to create interview' },
            { status: 500 }
        );
    }
}

// Get user's interviews
export async function GET(request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        await connectDB();

        const user = await User.findOne({ clerkId: userId });
        if (!user) {
            return NextResponse.json({ interviews: [] });
        }

        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const limit = parseInt(searchParams.get('limit') || '10');

        const query = { userId: user._id };
        if (status) {
            query.status = status;
        }

        const interviews = await Interview.find(query)
            .sort({ createdAt: -1 })
            .limit(limit)
            .select('-questions.answer -questions.evaluation');

        return NextResponse.json({ interviews });

    } catch (error) {
        console.error('Get interviews error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch interviews' },
            { status: 500 }
        );
    }
}
