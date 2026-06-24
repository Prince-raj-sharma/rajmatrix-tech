import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Course from '@/models/Course';
import PDF from '@/models/PDF';
import Order from '@/models/Order';
import Enrollment from '@/models/Enrollment';
import Certificate from '@/models/Certificate';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  await dbConnect();

  const [
    totalUsers,
    totalCourses,
    totalPDFs,
    totalOrders,
    pendingPayments,
    revenueResult,
    activeEnrollments,
    expiredEnrollments,
    certificatesIssued,
  ] = await Promise.all([
    User.countDocuments(),
    Course.countDocuments(),
    PDF.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ status: { $in: ['pending_verification', 'created'] } }),
    Order.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    Enrollment.countDocuments({ isActive: true }),
    Enrollment.countDocuments({ isActive: false, validityType: 'days', expiryDate: { $lt: new Date() } }),
    Certificate.countDocuments({ revoked: false }),
  ]);

  const revenue = revenueResult[0]?.total || 0;

  return NextResponse.json({
    success: true,
    data: {
      totalUsers,
      totalCourses,
      totalPDFs,
      totalOrders,
      pendingPayments,
      revenue,
      activeEnrollments,
      expiredEnrollments,
      certificatesIssued,
    }
  });
}
