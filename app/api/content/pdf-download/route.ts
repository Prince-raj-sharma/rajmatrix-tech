import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PDF from '@/models/PDF';
import { getCurrentUser } from '@/lib/auth';
import { hasUserPurchased, generateProtectedPdfUrl, getPublicIdFromUrl } from '@/lib/access';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const pdfId = searchParams.get('pdfId');

    if (!pdfId) {
      return NextResponse.json({ error: 'pdfId required' }, { status: 400 });
    }

    await dbConnect();

    const pdf = await PDF.findById(pdfId);
    if (!pdf) {
      return NextResponse.json({ error: 'PDF not found' }, { status: 404 });
    }

    // Verify purchase
    const purchased = await hasUserPurchased(user.userId, pdfId, 'pdf');
    if (!purchased) {
      return NextResponse.json({ error: 'Purchase required' }, { status: 403 });
    }

    const publicId = getPublicIdFromUrl(pdf.fileUrl);
    if (!publicId) {
      return NextResponse.json({ error: 'Invalid PDF' }, { status: 500 });
    }

    // Short-lived signed download URL
    const protectedUrl = generateProtectedPdfUrl(publicId, 600);

    return NextResponse.json({
      success: true,
      downloadUrl: protectedUrl,
      filename: pdf.title + '.pdf',
      expiresIn: 600,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
