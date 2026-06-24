import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Certificate from '@/models/Certificate';
import Enrollment from '@/models/Enrollment';
import Course from '@/models/Course';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  try {
    await dbConnect();
    const { courseId } = await request.json();

    const enrollment = await Enrollment.findOne({ userId: user.userId, courseId });
    if (!enrollment) return NextResponse.json({ success: false, error: 'No enrollment' }, { status: 404 });

    const course = await Course.findById(courseId);
    if (!course || !course.certificateEnabled) {
      return NextResponse.json({ success: false, error: 'Certificate not available' }, { status: 400 });
    }

    // Check if completed (simple check: percentage >= 100)
    // For now we assume user can request if enrolled. Real logic would check progress.
    const existing = await Certificate.findOne({ enrollmentId: enrollment._id });
    if (existing && !existing.revoked) {
      return NextResponse.json({ success: true, certificate: existing });
    }

    const certId = 'RM-' + Date.now().toString(36).toUpperCase() + '-' + user.userId.toString().slice(-4);

    const cert = await Certificate.create({
      userId: user.userId,
      courseId,
      enrollmentId: enrollment._id,
      certificateId: certId,
      studentName: (await User.findById(user.userId))?.name || 'Student',
      courseName: course.title,
      issuedAt: new Date(),
    });

    enrollment.certificateIssued = true;
    enrollment.certificateId = certId;
    enrollment.certificateIssuedAt = new Date();
    await enrollment.save();

    return NextResponse.json({ success: true, certificate: cert });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

  await dbConnect();
  const certs = await Certificate.find({ userId: user.userId, revoked: false }).populate('courseId', 'title');
  return NextResponse.json({ success: true, data: certs });
}
