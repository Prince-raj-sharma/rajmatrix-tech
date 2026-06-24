import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { sendOTPEmail } from '@/lib/otp';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user || user.isVerified) {
      return NextResponse.json({ success: false, error: 'Invalid user or already verified' }, { status: 400 });
    }

    const otp = user.generateOTP();
    await user.save();

    await sendOTPEmail(email, otp, 'verification');

    return NextResponse.json({ success: true, message: 'New OTP sent to your email' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
