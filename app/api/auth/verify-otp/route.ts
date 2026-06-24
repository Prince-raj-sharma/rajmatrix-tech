import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { signToken, setAuthCookie } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json({ success: false, error: 'Email and OTP are required' }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    if (user.isVerified) {
      return NextResponse.json({ success: true, message: 'Already verified' });
    }

    if (!user.otp || !user.otpExpiry || user.otp !== otp || new Date() > user.otpExpiry) {
      return NextResponse.json({ success: false, error: 'Invalid or expired OTP' }, { status: 400 });
    }

    // Verify user
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    // Send welcome email
    await sendEmail(
      user.email,
      'Welcome to RajMatrix.Tech!',
      `<h2>Welcome, ${user.name}!</h2><p>Your account has been verified. Start exploring premium courses and materials.</p>`
    );

    // Auto-login after verification
    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      message: 'Email verified successfully!',
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role },
    });

    response.cookies.set(setAuthCookie(token));
    return response;
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
