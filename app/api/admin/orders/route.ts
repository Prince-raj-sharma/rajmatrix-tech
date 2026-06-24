import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { getCurrentUser } from '@/lib/auth';
import { createEnrollmentAfterPayment } from '@/lib/enrollment';
import { sendEmail } from '@/lib/email';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  await dbConnect();
  const orders = await Order.find().populate('userId', 'name email').sort({ createdAt: -1 });
  return NextResponse.json({ success: true, data: orders });
}

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await dbConnect();
    const { orderId, action, remarks } = await request.json();

    const order = await Order.findById(orderId);
    if (!order) return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });

    if (action === 'approve') {
      order.status = 'paid';
      order.remarks = remarks || 'Approved by admin';
      await order.save();

      // Activate enrollment if it's a course
      if (order.type === 'course') {
        await createEnrollmentAfterPayment(order._id.toString());
      }

      // Notify user
      await sendEmail(
        (order as any).userId?.email || '',
        `Payment Approved - ${order.itemTitle}`,
        `<p>Your payment for <strong>${order.itemTitle}</strong> has been approved. You now have access.</p>`
      );

      return NextResponse.json({ success: true, message: 'Payment approved' });
    }

    if (action === 'reject') {
      order.status = 'rejected';
      order.remarks = remarks || 'Rejected by admin';
      await order.save();

      await sendEmail(
        (order as any).userId?.email || '',
        `Payment Rejected - ${order.itemTitle}`,
        `<p>Your payment for <strong>${order.itemTitle}</strong> was rejected. Reason: ${remarks || 'Contact support'}</p>`
      );

      return NextResponse.json({ success: true, message: 'Payment rejected' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
