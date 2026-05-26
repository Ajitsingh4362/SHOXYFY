import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Customer from '@/models/Customer';
import User from '@/models/User';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  requireAdmin();
  await connectDB();
  const [customers, users] = await Promise.all([
    Customer.find().sort({ updatedAt: -1 }).lean(),
    User.find().select('-password').sort({ createdAt: -1 }).lean()
  ]);

  const map = new Map();
  customers.forEach((c) => map.set(c.email || c.phone || String(c._id), { ...c, source: 'Order Customer' }));
  users.forEach((u) => {
    const key = u.email || u.phone || String(u._id);
    map.set(key, { ...(map.get(key) || {}), ...u, source: map.has(key) ? 'Account + Order' : 'Registered Account' });
  });

  return NextResponse.json(Array.from(map.values()));
}
