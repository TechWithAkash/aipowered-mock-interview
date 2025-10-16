import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db';
import Interview from '@/models/Interview';
import User from '@/models/User';
import { generateQuestion, evaluateAnswer } from '@/lib/gemini';

// Get interview by ID
export async function GET(request, { params }) {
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
        });

        if (!interview) {
            return NextResponse.json(
                { error: 'Interview not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ interview });

    } catch (error) {
        console.error('Get interview error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch interview' },
            { status: 500 }
        );
    }
}

// Start interview (change status to in_progress)
export async function PATCH(request, { params }) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { action, answer } = await request.json();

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
        });

        if (!interview) {
            return NextResponse.json(
                { error: 'Interview not found' },
                { status: 404 }
            );
        }

        // Handle different actions
        if (action === 'start') {
            interview.status = 'in_progress';
            interview.startedAt = new Date();
            await interview.save();

            return NextResponse.json({
                success: true,
                interview: {
                    _id: interview._id,
                    status: interview.status,
                    currentQuestion: interview.questions[interview.currentQuestionIndex],
                    questionNumber: interview.currentQuestionIndex + 1,
                    totalQuestions: interview.config.questionCount,
                },
            });
        }

        if (action === 'submit_answer') {
            const currentQuestion = interview.questions[interview.currentQuestionIndex];

            // Save answer
            currentQuestion.answer = {
                text: answer.text,
                timeSpent: answer.timeSpent || 0,
                submittedAt: new Date(),
            };

            // Evaluate answer using Gemini AI
            const evalResult = await evaluateAnswer(
                currentQuestion.text,
                answer.text,
                {
                    keyPoints: currentQuestion.evaluationCriteria,
                    expectedAnswer: currentQuestion.expectedAnswer,
                }
            );

            if (evalResult.success) {
                currentQuestion.evaluation = {
                    score: evalResult.evaluation.score,
                    feedback: evalResult.evaluation.feedback,
                    detailedAnalysis: evalResult.evaluation.detailedAnalysis,
                    keywordMatch: evalResult.evaluation.keywordMatch,
                    evaluatedAt: new Date(),
                };
            }

            // Check if more questions needed
            if (interview.currentQuestionIndex + 1 < interview.config.questionCount) {
                // Generate next question
                const nextQuestionResult = await generateQuestion(interview.config, {
                    userProfile: user.profile?.bio || '',
                    previousAnswers: interview.questions
                        .filter(q => q.evaluation)
                        .map(q => `Q: ${q.text}\nA: ${q.answer.text}\nScore: ${q.evaluation.score}`),
                    adaptiveLevel: calculateAdaptiveLevel(interview),
                });

                const nextQuestion = nextQuestionResult.success
                    ? nextQuestionResult.question
                    : nextQuestionResult.fallback;

                interview.questions.push({
                    text: nextQuestion.text,
                    order: interview.currentQuestionIndex + 2,
                    difficulty: nextQuestion.difficulty,
                    expectedAnswer: nextQuestion.expectedAnswer,
                    evaluationCriteria: nextQuestion.evaluationCriteria?.keyPoints || [],
                });

                interview.currentQuestionIndex += 1;
            } else {
                // Interview complete
                interview.status = 'completed';
                interview.completedAt = new Date();

                // Calculate scores
                interview.scores = interview.calculateScores();
                interview.metrics = interview.calculateMetrics();
            }

            await interview.save();

            return NextResponse.json({
                success: true,
                evaluation: currentQuestion.evaluation,
                nextQuestion: interview.status === 'completed'
                    ? null
                    : interview.questions[interview.currentQuestionIndex],
                isComplete: interview.status === 'completed',
                currentScore: currentQuestion.evaluation?.score,
            });
        }

        return NextResponse.json(
            { error: 'Invalid action' },
            { status: 400 }
        );

    } catch (error) {
        console.error('Update interview error:', error);
        return NextResponse.json(
            { error: 'Failed to update interview' },
            { status: 500 }
        );
    }
}

// Helper to calculate adaptive difficulty
function calculateAdaptiveLevel(interview) {
    const recentQuestions = interview.questions.slice(-3);
    const evaluatedQuestions = recentQuestions.filter(q => q.evaluation);

    if (evaluatedQuestions.length === 0) return 0;

    const avgScore = evaluatedQuestions.reduce((sum, q) => sum + q.evaluation.score, 0) / evaluatedQuestions.length;

    if (avgScore >= 85) return 1; // Increase difficulty
    if (avgScore >= 70) return 0; // Keep same
    if (avgScore >= 50) return -1; // Decrease slightly
    return -2; // Decrease more
}
