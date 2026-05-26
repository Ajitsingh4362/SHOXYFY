'use client';
import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLink, setResetLink] = useState('');

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setResetLink('');
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      toast.success(data.message || 'Reset link sent');
      if (data.resetLink) setResetLink(data.resetLink);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return <main className="min-h-[70vh] bg-gradient-to-br from-[#121212] via-[#2B2118] to-[#8A1538] px-4 py-16"><div className="mx-auto max-w-md luxury-panel rounded-3xl p-8"><p className="section-eyebrow">Secure Recovery</p><h1 className="font-display text-4xl font-black text-[#121212] mt-3">Forgot Password</h1><p className="mt-3 text-slate-600">Enter your registered email. We will send you a secure reset link.</p><form onSubmit={submit} className="mt-7 grid gap-4"><input className="input rounded-xl" type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)} required/><button disabled={loading} className="premium-btn-buy py-4 rounded-xl font-black uppercase disabled:opacity-60">{loading?'Sending...':'Send Reset Link'}</button></form>{resetLink && <div className="mt-5 rounded-xl border border-[#D4AF37]/40 bg-[#fff8df] p-4 text-sm break-all"><b>Local demo reset link:</b><br/><Link className="text-[#8A1538] font-bold" href={resetLink.replace(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000','')}>{resetLink}</Link></div>}<p className="mt-5 text-center text-slate-600"><Link className="font-black text-[#8A1538]" href="/login">Back to Sign In</Link></p></div></main>;
}
