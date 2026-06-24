import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Progress from '@/models/Progress';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  await dbConnect();
  const progress = await Progress.find({ userId: user.userId });
  return NextResponse.json({ success: true, data: progress });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const { courseId, completedLessons, totalLessons } = await request.json();

    const percentage = Math.round((completedLessons / totalLessons) * 100);

    const progress = await Progress.findOneAndUpdate(
      { userId: user.userId, courseId },
      {
        completedLessons,
        totalLessons,
        percentage,
        lastAccessed: new Date(),
        completed: percentage >= 100,
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, data: progress });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
