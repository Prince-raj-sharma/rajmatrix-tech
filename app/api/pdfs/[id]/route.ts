import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import PDF from '@/models/PDF';
import { requireAuth } from '@/lib/auth';
import { validateContentAccess, generateProtectedPdfUrl, getPublicIdFromUrl } from '@/lib/access';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await dbConnect();

    const pdf = await PDF.findById(id).lean();
    if (!pdf) {
      return NextResponse.json({ success: false, error: 'PDF not found' }, { status: 404 });
    }

    // Require auth + purchase
    const authResult = await requireAuth(request);
    if ('error' in authResult) {
      return NextResponse.json({ success: false, error: authResult.error }, { status: authResult.status });
    }

    const { user } = authResult;

    const accessCheck = await validateContentAccess(user.userId, pdf._id.toString(), 'pdf');
    if (!accessCheck.allowed) {
      return NextResponse.json({ 
        success: false, 
        error: accessCheck.reason || 'Purchase required' 
      }, { status: 403 });
    }

    // Generate protected signed download URL
    let protectedFileUrl = null;
    if (pdf.fileUrl) {
      const publicId = getPublicIdFromUrl(pdf.fileUrl);
      if (publicId) {
        protectedFileUrl = generateProtectedPdfUrl(publicId, 600); // 10 minutes
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        ...pdf,
        fileUrl: protectedFileUrl, // Protected
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
