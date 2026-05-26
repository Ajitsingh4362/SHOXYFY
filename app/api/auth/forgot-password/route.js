import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectDB } from '@/lib/db';
import User from '@/models/User';

async function sendResetEmail({ to, name, resetLink }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'Shoxyfy <onboarding@resend.dev>';
  if (!apiKey) return { skipped: true };

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      subject: 'Reset your Shoxyfy password',
      html: `<div style="font-family:Arial,sans-serif;line-height:1.7;color:#111"><h2>Reset your password</h2><p>Hi ${name || 'Customer'},</p><p>Click the button below to reset your Shoxyfy account password. This link is valid for 15 minutes.</p><p><a href="${resetLink}" style="display:inline-block;background:#111;color:#fff;padding:12px 20px;text-decoration:none;border-radius:8px">Reset Password</a></p><p>If you did not request this, you can ignore this email.</p></div>`
    })
  });
  if (!res.ok) throw new Error('Email service failed');
  return { sent: true };
}

export async function POST(req) {
  try {
    await connectDB();
    const { email } = await req.json();
    if (!email) return NextResponse.json({ error: 'Email is required' }, { status: 400 });

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    // Same message for security; no account enumeration.
    if (!user) return NextResponse.json({ message: 'If this email exists, a reset link has been sent.' });

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const resetLink = `${siteUrl}/reset-password?token=${rawToken}&email=${encodeURIComponent(normalizedEmail)}`;
    const result = await sendResetEmail({ to: normalizedEmail, name: user.name, resetLink });

    return NextResponse.json({
      message: result.skipped ? 'Reset link generated. Add RESEND_API_KEY on Vercel to send emails.' : 'Password reset link sent to your email.',
      resetLink: result.skipped ? resetLink : undefined
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'Unable to process reset request' }, { status: 500 });
  }
}
