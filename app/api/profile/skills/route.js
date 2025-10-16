import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

// GET user skills
export async function GET() {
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

        return NextResponse.json({ skills: user.skills || [] });
    } catch (error) {
        console.error('Get skills error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch skills' },
            { status: 500 }
        );
    }
}

// UPDATE user skills
export async function POST(request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { skills } = await request.json();

        if (!Array.isArray(skills)) {
            return NextResponse.json(
                { error: 'Skills must be an array' },
                { status: 400 }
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

        user.skills = skills;
        await user.save();

        return NextResponse.json({
            message: 'Skills updated successfully',
            skills: user.skills,
        });
    } catch (error) {
        console.error('Update skills error:', error);
        return NextResponse.json(
            { error: 'Failed to update skills' },
            { status: 500 }
        );
    }
}

// DELETE a skill
export async function DELETE(request) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(request.url);
        const skillName = searchParams.get('name');

        if (!skillName) {
            return NextResponse.json(
                { error: 'Skill name is required' },
                { status: 400 }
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

        user.skills = user.skills.filter(skill => skill.name !== skillName);
        await user.save();

        return NextResponse.json({
            message: 'Skill removed successfully',
            skills: user.skills,
        });
    } catch (error) {
        console.error('Delete skill error:', error);
        return NextResponse.json(
            { error: 'Failed to remove skill' },
            { status: 500 }
        );
    }
}
