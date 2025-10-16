import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

// GET user profile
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

    let user = await User.findOne({ clerkId: userId });

    if (!user) {
      // Create user if doesn't exist
      user = await User.create({
        clerkId: userId,
        name: 'User',
        password: 'clerk-auth',
        role: 'candidate',
      });
    }

    return NextResponse.json({ user: user.toPublicProfile() });
  } catch (error) {
    console.error('Get profile error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

// UPDATE user profile
export async function PATCH(request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const data = await request.json();

    await connectDB();

    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Update allowed fields
    if (data.name) user.name = data.name;
    if (data.profile) {
      user.profile = { ...user.profile, ...data.profile };
    }
    if (data.preferences) {
      user.preferences = { ...user.preferences, ...data.preferences };
    }

    await user.save();

    return NextResponse.json({
      message: 'Profile updated successfully',
      user: user.toPublicProfile(),
    });
  } catch (error) {
    console.error('Update profile error:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return NextResponse.json(
        { error: messages.join(', ') },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
