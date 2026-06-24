import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { sendOTPEmail } from '@/lib/otp';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if user exists
      return NextResponse.json({ success: true, message: 'If the email exists, an OTP has been sent.' });
    }

    const otp = user.generateOTP();
    // Store OTP also as reset token for simplicity
    user.resetPasswordToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 min
    await user.save();

    await sendOTPEmail(email, otp, 'reset');

    return NextResponse.json({ 
      success: true, 
      message: 'OTP sent to your email for password reset.',
      email 
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
