import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Certificate from '@/models/Certificate';
import Enrollment from '@/models/Enrollment';
import Course from '@/models/Course';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });

  try {
    await dbConnect();
    const { courseId, userId } = await request.json();

    const course = await Course.findById(courseId);
    if (!course || !course.certificateEnabled) return NextResponse.json({ success: false, error: 'Certificate not enabled' }, { status: 400 });

    const enrollment = await Enrollment.findOne({ userId, courseId });
    if (!enrollment) return NextResponse.json({ success: false, error: 'No enrollment found' }, { status: 404 });

    const student = await User.findById(userId);
    const certId = 'RM-' + Date.now().toString(36).toUpperCase();

    const cert = await Certificate.create({
      userId,
      courseId,
      enrollmentId: enrollment._id,
      certificateId: certId,
      studentName: student?.name || 'Student',
      courseName: course.title,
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
