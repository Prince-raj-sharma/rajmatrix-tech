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

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email would be sent to:', to, subject);
      return { success: true, message: 'Email simulated (no SMTP configured)' };
    }

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RajMatrix.Tech <princerajpiyush84@gmail.com>',
      to,
      subject,
      html,
    });

    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error: 'Failed to send email' };
  }
}

export const emailTemplates = {
  purchaseConfirmation: (name: string, item: string, amount: number, type: string) => `
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
      <h1 style="color: #0A2540;">Thank you for your purchase, ${name}!</h1>
      <p>You have successfully purchased the ${type}: <strong>${item}</strong></p>
      <p><strong>Amount paid:</strong> ₹${amount}</p>
      <p>You can access your content immediately from your dashboard.</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" 
         style="display: inline-block; background: #0A2540; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px;">
        Go to Dashboard
      </a>
      <p style="margin-top: 40px; font-size: 12px; color: #666;">
        RajMatrix.Tech — Premium Learning Platform
      </p>
    </div>
  `,
};
