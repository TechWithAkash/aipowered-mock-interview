import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db';
import Interview from '@/models/Interview';
import User from '@/models/User';
import { generateFeedback } from '@/lib/gemini';

// Generate comprehensive feedback for completed interview
export async function POST(request, { params }) {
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
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        const resolvedParams = await params;
        const interview = await Interview.findOne({
            _id: resolvedParams.id,
            userId: user._id,
            status: 'completed',
        });

        if (!interview) {
            return NextResponse.json(
                { error: 'Interview not found or not completed' },
                { status: 404 }
            );
        }

        // Generate comprehensive feedback using Gemini AI
        const feedbackResult = await generateFeedback(interview);

        if (!feedbackResult.success) {
            return NextResponse.json(
                { error: 'Failed to generate feedback' },
                { status: 500 }
            );
        }

        // Optionally save feedback to interview document
        interview.comprehensiveFeedback = feedbackResult.feedback;
        await interview.save();

        return NextResponse.json({
            success: true,
            feedback: feedbackResult.feedback,
        });

    } catch (error) {
        console.error('Generate feedback error:', error);
        return NextResponse.json(
            { error: 'Failed to generate feedback' },
            { status: 500 }
        );
    }
}
