'use client';
import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const email = params.get('email') || '';
  const token = params.get('token') || '';
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      toast.success('Password updated');
      router.push('/login');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return <div className="mx-auto max-w-md luxury-panel rounded-3xl p-8"><p className="section-eyebrow">New Password</p><h1 className="font-display text-4xl font-black text-[#121212] mt-3">Reset Password</h1>{(!email || !token) ? <div className="mt-6 text-slate-600">Reset link is missing or invalid. <Link className="font-black text-[#8A1538]" href="/forgot-password">Request a new link</Link>.</div> : <form onSubmit={submit} className="mt-7 grid gap-4"><input className="input rounded-xl bg-slate-50" value={email} readOnly/><input className="input rounded-xl" type="password" placeholder="New password" value={password} onChange={e=>setPassword(e.target.value)} required/><button disabled={loading} className="premium-btn-buy py-4 rounded-xl font-black uppercase disabled:opacity-60">{loading?'Updating...':'Update Password'}</button></form>}</div>;
}

export default function ResetPassword() {
  return <main className="min-h-[70vh] bg-gradient-to-br from-[#121212] via-[#2B2118] to-[#8A1538] px-4 py-16"><Suspense fallback={<div className="mx-auto max-w-md luxury-panel rounded-3xl p-8">Loading...</div>}><ResetPasswordForm /></Suspense></main>;
}
