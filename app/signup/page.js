'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Signup() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');
      localStorage.setItem('shoxyfy_user', JSON.stringify(data.user));
      dispatchEvent(new Event('user-updated'));
      toast.success('Account created');
      router.push('/profile');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return <main className="min-h-[70vh] bg-gradient-to-br from-[#111111] via-[#1b1712] to-[#8A1538] px-4 py-16"><div className="mx-auto max-w-md bg-white rounded-3xl shadow-2xl p-8"><p className="section-eyebrow">Join Shoxyfy</p><h1 className="font-display text-4xl font-black text-[#111111] mt-3">Create Account</h1><p className="mt-3 text-slate-600">Create your customer account for faster checkout and future orders.</p><form onSubmit={submit} className="mt-7 grid gap-4"><input className="input rounded-xl" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /><input className="input rounded-xl" placeholder="Phone number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required /><input className="input rounded-xl" type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /><input className="input rounded-xl" type="password" placeholder="Create password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required /><button disabled={loading} className="premium-btn-buy py-4 rounded-xl font-black uppercase disabled:opacity-60">{loading ? 'Creating...' : 'Create Account'}</button></form><p className="mt-5 text-center text-slate-600">Already registered? <Link className="font-black text-[#8A1538]" href="/login">Sign In</Link></p></div></main>;
}
