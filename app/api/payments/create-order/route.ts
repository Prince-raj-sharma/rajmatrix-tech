import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { createRazorpayOrder } from '@/lib/razorpay';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { amount, itemId, type, itemTitle } = await request.json();

    if (!amount || !itemId || !type) {
      return NextResponse.json({ success: false, error: 'Missing fields' }, { status: 400 });
    }

    await dbConnect();

    const order = await createRazorpayOrder(amount, `order_${Date.now()}`);

    // Save initial order record
    const Order = (await import('@/models/Order')).default;
    await Order.create({
      userId: user.userId,
      type,
      itemId,
      itemTitle: itemTitle || 'Item',
      amount,
      razorpayOrderId: order.id,
      status: 'created',
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
