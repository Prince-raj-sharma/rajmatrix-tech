import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PDF from '@/models/PDF';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    // Never expose raw fileUrl in public listings
    const pdfs = await PDF.find({ isPublished: true })
      .select('-fileUrl')
      .sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: pdfs });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await dbConnect();
    const body = await request.json();
    const pdf = await PDF.create(body);
    return NextResponse.json({ success: true, data: pdf });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
