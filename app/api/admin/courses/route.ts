import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { getCurrentUser } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  await dbConnect();
  const courses = await Course.find().sort({ createdAt: -1 });
  return NextResponse.json({ success: true, data: courses });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await dbConnect();
    const formData = await request.formData();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const categoryType = (formData.get('categoryType') as 'predefined' | 'custom') || 'predefined';
    const customCategoryName = formData.get('customCategoryName') as string;
    const instructor = formData.get('instructor') as string;
    const duration = formData.get('duration') as string;
    const level = formData.get('level') as string || 'Intermediate';

    const thumbnailFile = formData.get('thumbnail') as File;
    const videoFile = formData.get('video') as File;

    const validityType = (formData.get('validityType') as 'lifetime' | 'days') || 'lifetime';
    const validityDays = parseInt(formData.get('validityDays') as string) || 0;
    const certificateEnabled = formData.get('certificateEnabled') === 'true';

    if (!title || !description || !price || !thumbnailFile || !videoFile) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const thumbnailBuffer = Buffer.from(await thumbnailFile.arrayBuffer());
    const thumbnailUrl = await uploadToCloudinary(thumbnailBuffer, 'rajmatrix/courses', 'image');

    const videoBuffer = Buffer.from(await videoFile.arrayBuffer());
    const videoUrl = await uploadToCloudinary(videoBuffer, 'rajmatrix/courses', 'video');

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const course = await Course.create({
      title,
      slug,
      description,
      price,
      category,
      categoryType,
      customCategoryName,
      thumbnail: thumbnailUrl,
      videoUrl,
      duration,
      level,
      instructor,
      isPublished: true,
      validityType,
      validityDays,
      certificateEnabled,
    });

    return NextResponse.json({ success: true, data: course });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
