import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { verifyPaymentSignature } from '@/lib/razorpay';
import { getCurrentUser } from '@/lib/auth';
import Order from '@/models/Order';
import { sendEmail, emailTemplates } from '@/lib/email';
import { createEnrollmentAfterPayment } from '@/lib/enrollment';

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, itemId, type } = await request.json();

    const isValid = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) {
      return NextResponse.json({ success: false, error: 'Invalid payment signature' }, { status: 400 });
    }

    const order = await Order.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: 'paid',
      },
      { new: true }
    );

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    // Activate enrollment for courses
    if (order.type === 'course') {
      await createEnrollmentAfterPayment(order._id.toString());
    }

    await sendEmail(
      user.email,
      `Purchase Confirmation - ${order.itemTitle}`,
      emailTemplates.purchaseConfirmation(user.email.split('@')[0], order.itemTitle, order.amount, order.type)
    );

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
