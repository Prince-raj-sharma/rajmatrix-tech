import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PDF from '@/models/PDF';
import { getCurrentUser } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  await dbConnect();
  const pdfs = await PDF.find().sort({ createdAt: -1 });
  return NextResponse.json({ success: true, data: pdfs });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  try {
    await dbConnect();
    const formData = await request.formData();

    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const pages = parseInt(formData.get('pages') as string) || 0;

    const file = formData.get('file') as File;
    const thumbnailFile = formData.get('thumbnail') as File;

    if (!title || !description || !price || !file) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const pdfBuffer = Buffer.from(await file.arrayBuffer());
    const fileUrl = await uploadToCloudinary(pdfBuffer, 'rajmatrix/pdfs', 'raw');

    let thumbnailUrl = '';
    if (thumbnailFile) {
      const thumbBuffer = Buffer.from(await thumbnailFile.arrayBuffer());
      thumbnailUrl = await uploadToCloudinary(thumbBuffer, 'rajmatrix/pdfs', 'image');
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const pdf = await PDF.create({
      title,
      slug,
      description,
      price,
      category,
      fileUrl,
      thumbnail: thumbnailUrl,
      pages,
      isPublished: true,
    });

    return NextResponse.json({ success: true, data: pdf });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
