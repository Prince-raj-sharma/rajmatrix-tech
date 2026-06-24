import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const payload = await getCurrentUser(request);
    if (!payload) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const user = await User.findById(payload.userId).select('-password -otp -otpExpiry -resetPasswordToken');
    if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const payload = await getCurrentUser(request);
    if (!payload) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const { name, phone } = await request.json();

    const user = await User.findById(payload.userId);
    if (!user) return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });

    if (name) user.name = name;
    if (phone) {
      if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
        return NextResponse.json({ success: false, error: 'Invalid phone number' }, { status: 400 });
      }
      user.phone = phone.replace(/\D/g, '');
    }

    await user.save();

    return NextResponse.json({ 
      success: true, 
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone } 
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
