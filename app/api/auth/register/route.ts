import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { sendOTPEmail } from '@/lib/otp';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { name, email, phone, password, confirmPassword } = await request.json();

    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
      return NextResponse.json({ success: false, error: 'All fields are required (name, email, phone, password, confirm password)' }, { status: 400 });
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ success: false, error: 'Passwords do not match' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ success: false, error: 'Password must be at least 6 characters' }, { status: 400 });
    }
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      return NextResponse.json({ success: false, error: 'Please enter a valid 10-digit phone number' }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ success: false, error: 'User with this email already exists' }, { status: 400 });
    }

    // Create unverified user
    const user = await User.create({
      name,
      email,
      phone: phone.replace(/\D/g, ''),
      password,
      role: 'user',
      isVerified: false,
    });

    // Generate and send OTP
    const otp = user.generateOTP();
    await user.save();

    const emailSent = await sendOTPEmail(email, otp, 'verification');
    if (!emailSent) {
      console.warn('OTP email failed to send but user created');
    }

    return NextResponse.json({
      success: true,
      message: 'Account created. Please verify your email with the OTP sent.',
      userId: user._id,
      email: user.email,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
