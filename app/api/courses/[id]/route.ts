import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { requireAuth, requirePurchase } from '@/lib/auth';
import { validateContentAccess, generateProtectedVideoUrl, getPublicIdFromUrl } from '@/lib/access';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await dbConnect();

    const course = await Course.findById(id).lean();
    if (!course) {
      return NextResponse.json({ success: false, error: 'Course not found' }, { status: 404 });
    }

    // Public listing - return limited data
    const isPublicList = request.nextUrl.searchParams.get('public') === 'true';
    if (isPublicList) {
      return NextResponse.json({
        success: true,
        data: {
          _id: course._id,
          title: course.title,
          slug: course.slug,
          description: course.description,
          price: course.price,
          category: course.category,
          thumbnail: course.thumbnail,
          duration: course.duration,
          instructor: course.instructor,
          level: course.level,
        },
      });
    }

    // For full access - require authentication + purchase
    const authResult = await requireAuth(request);
    if ('error' in authResult) {
      return NextResponse.json({ success: false, error: authResult.error }, { status: authResult.status });
    }

    const { user } = authResult;

    // Strict database validation
    const accessCheck = await validateContentAccess(user.userId, course._id.toString(), 'course');
    if (!accessCheck.allowed) {
      return NextResponse.json({ 
        success: false, 
        error: accessCheck.reason || 'Access denied',
        requiresPurchase: true 
      }, { status: 403 });
    }

    // Generate protected video URL (never expose raw videoUrl)
    let protectedVideoUrl = null;
    if (course.videoUrl) {
      const publicId = getPublicIdFromUrl(course.videoUrl);
      if (publicId) {
        protectedVideoUrl = generateProtectedVideoUrl(publicId, 3600); // 1 hour
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        ...course,
        videoUrl: protectedVideoUrl, // Protected signed URL only
        rawVideoUrl: undefined, // Never leak
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
