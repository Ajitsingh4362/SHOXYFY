'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      localStorage.setItem('shoxyfy_user', JSON.stringify(data.user));
      dispatchEvent(new Event('user-updated'));
      toast.success('Login successful');
      router.push('/profile');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return <main className="min-h-[70vh] bg-gradient-to-br from-[#111111] via-[#1b1712] to-[#8A1538] px-4 py-16"><div className="mx-auto max-w-md bg-white rounded-3xl shadow-2xl p-8"><p className="section-eyebrow">Customer Account</p><h1 className="font-display text-4xl font-black text-[#111111] mt-3">Sign In</h1><p className="mt-3 text-slate-600">Login to manage your profile and continue checkout faster.</p><form onSubmit={submit} className="mt-7 grid gap-4"><input className="input rounded-xl" type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /><input className="input rounded-xl" type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /><button disabled={loading} className="premium-btn-buy py-4 rounded-xl font-black uppercase disabled:opacity-60">{loading ? 'Signing in...' : 'Sign In'}</button></form><div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-600"><Link className="font-black text-[#8A1538]" href="/forgot-password">Forgot password?</Link><span>New customer? <Link className="font-black text-[#8A1538]" href="/signup">Create Account</Link></span></div></div></main>;
}
