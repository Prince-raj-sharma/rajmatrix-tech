import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PDF from '@/models/PDF';
import { getCurrentUser } from '@/lib/auth';
import { uploadToCloudinary } from '@/lib/cloudinary';
import cloudinary from '@/lib/cloudinary';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  await dbConnect();
  const pdf = await PDF.findById(id);
  return NextResponse.json({ success: true, data: pdf });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  try {
    await dbConnect();
    const formData = await request.formData();

    const pdf = await PDF.findById(id);
    if (!pdf) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    pdf.title = formData.get('title') as string || pdf.title;
    pdf.description = formData.get('description') as string || pdf.description;
    pdf.price = parseFloat(formData.get('price') as string) || pdf.price;
    pdf.category = formData.get('category') as string || pdf.category;
    pdf.pages = parseInt(formData.get('pages') as string) || pdf.pages;

    const newFile = formData.get('file') as File;
    if (newFile && newFile.size > 0) {
      const buffer = Buffer.from(await newFile.arrayBuffer());
      const url = await uploadToCloudinary(buffer, 'rajmatrix/pdfs', 'raw');
      pdf.fileUrl = url;
    }

    const newThumb = formData.get('thumbnail') as File;
    if (newThumb && newThumb.size > 0) {
      const buffer = Buffer.from(await newThumb.arrayBuffer());
      const url = await uploadToCloudinary(buffer, 'rajmatrix/pdfs', 'image');
      pdf.thumbnail = url;
    }

    await pdf.save();
    return NextResponse.json({ success: true, data: pdf });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  await dbConnect();
  const pdf = await PDF.findById(id);
  if (!pdf) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

  try {
    if (pdf.fileUrl) {
      const publicId = pdf.fileUrl.split('/').pop()?.split('.')[0];
      if (publicId) await cloudinary.uploader.destroy(`rajmatrix/pdfs/${publicId}`, { resource_type: 'raw' });
    }
    if (pdf.thumbnail) {
      const publicId = pdf.thumbnail.split('/').pop()?.split('.')[0];
      if (publicId) await cloudinary.uploader.destroy(`rajmatrix/pdfs/${publicId}`, { resource_type: 'image' });
    }
  } catch {}

  await PDF.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
