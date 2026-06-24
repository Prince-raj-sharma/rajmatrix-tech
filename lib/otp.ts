import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendOTPEmail(email: string, otp: string, purpose: string = 'verification') {
  const subject = purpose === 'reset' 
    ? 'Reset Your Password - RajMatrix.Tech' 
    : 'Verify Your Account - RajMatrix.Tech';

  const html = `
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
      <h1 style="color: #0A2540;">RajMatrix.Tech</h1>
      <h2>${purpose === 'reset' ? 'Reset Your Password' : 'Verify Your Email'}</h2>
      
      <p>Your one-time password (OTP) is:</p>
      <div style="background: #f1f5f9; padding: 20px; font-size: 28px; font-weight: bold; letter-spacing: 6px; text-align: center; border-radius: 8px; margin: 20px 0;">
        ${otp}
      </div>
      
      <p>This code will expire in <strong>10 minutes</strong>.</p>
      
      <p style="color: #64748b; font-size: 13px; margin-top: 30px;">
        If you did not request this, please ignore this email.
      </p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RajMatrix.Tech <princerajpiyush84@gmail.com>',
      to: email,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.error('Failed to send OTP email:', error);
    return false;
  }
}
