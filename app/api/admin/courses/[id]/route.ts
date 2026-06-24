import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Course from '@/models/Course';
import { getCurrentUser } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';
import cloudinary from '@/lib/cloudinary';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  await dbConnect();
  const course = await Course.findById(id);
  if (!course) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  return NextResponse.json({ success: true, data: course });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await dbConnect();
    const formData = await request.formData();

    const course = await Course.findById(id);
    if (!course) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    // Update basic fields
    course.title = formData.get('title') as string || course.title;
    course.description = formData.get('description') as string || course.description;
    course.price = parseFloat(formData.get('price') as string) || course.price;
    course.category = formData.get('category') as string || course.category;
    course.categoryType = (formData.get('categoryType') as 'predefined' | 'custom') || course.categoryType;
    course.customCategoryName = formData.get('customCategoryName') as string || course.customCategoryName;
    course.duration = formData.get('duration') as string || course.duration;
    course.level = formData.get('level') as string || course.level;
    course.instructor = formData.get('instructor') as string || course.instructor;

    // Validity
    course.validityType = (formData.get('validityType') as any) || course.validityType;
    course.validityDays = parseInt(formData.get('validityDays') as string) || course.validityDays;

    // Certificate
    course.certificateEnabled = formData.get('certificateEnabled') === 'true';

    // Thumbnail
    const newThumbnail = formData.get('thumbnail') as File;
    if (newThumbnail && newThumbnail.size > 0) {
      const buffer = Buffer.from(await newThumbnail.arrayBuffer());
      const url = await uploadToCloudinary(buffer, 'rajmatrix/courses', 'image');
      course.thumbnail = url;
    }

    // Video
    const newVideo = formData.get('video') as File;
    if (newVideo && newVideo.size > 0) {
      const buffer = Buffer.from(await newVideo.arrayBuffer());
      const url = await uploadToCloudinary(buffer, 'rajmatrix/courses', 'video');
      course.videoUrl = url;
    }

    await course.save();
    return NextResponse.json({ success: true, data: course });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  await dbConnect();
  const course = await Course.findById(id);
  if (!course) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

  // Delete from Cloudinary (best effort)
  try {
    if (course.thumbnail) {
      const thumbPublicId = course.thumbnail.split('/').pop()?.split('.')[0];
      if (thumbPublicId) await cloudinary.uploader.destroy(`rajmatrix/courses/${thumbPublicId}`, { resource_type: 'image' });
    }
    if (course.videoUrl) {
      const vidPublicId = course.videoUrl.split('/').pop()?.split('.')[0];
      if (vidPublicId) await cloudinary.uploader.destroy(`rajmatrix/courses/${vidPublicId}`, { resource_type: 'video' });
    }
  } catch (e) {
    console.warn('Cloudinary cleanup failed');
  }

  await Course.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
