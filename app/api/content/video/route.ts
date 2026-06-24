import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { getCurrentUser } from '@/lib/auth';
import { hasUserPurchased, generateProtectedVideoUrl, getPublicIdFromUrl } from '@/lib/access';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');

    if (!courseId) {
      return NextResponse.json({ error: 'courseId required' }, { status: 400 });
    }

    await dbConnect();

    const course = await Course.findById(courseId);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Strict purchase verification
    const purchased = await hasUserPurchased(user.userId, courseId, 'course');
    if (!purchased) {
      return NextResponse.json({ error: 'Purchase required' }, { status: 403 });
    }

    // Generate fresh protected streaming URL
    const publicId = getPublicIdFromUrl(course.videoUrl);
    if (!publicId) {
      return NextResponse.json({ error: 'Invalid video' }, { status: 500 });
    }

    const protectedUrl = generateProtectedVideoUrl(publicId, 3600);

    return NextResponse.json({
      success: true,
      videoUrl: protectedUrl,
      expiresIn: 3600,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
