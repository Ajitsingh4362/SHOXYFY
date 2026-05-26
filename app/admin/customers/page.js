export const dynamic = 'force-dynamic';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/AdminShell';
import { requireAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Customer from '@/models/Customer';
import User from '@/models/User';
import { money } from '@/lib/utils';

export default async function Customers() {
  try { requireAdmin(); } catch (e) { redirect('/admin/login'); }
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

  const rows = Array.from(map.values());

  return <AdminShell>
    <h1 className="text-4xl font-black mb-6">Customers / Users</h1>
    <div className="card p-6 overflow-x-auto">
      <table className="w-full text-left">
        <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Address</th><th>Orders</th><th>Spent</th><th>Type</th></tr></thead>
        <tbody>{rows.map((c, idx) => <tr className="border-t" key={String(c._id || idx)}>
          <td className="py-3 font-bold">{c.name || '-'}</td>
          <td>{c.phone || '-'}</td>
          <td>{c.email || '-'}</td>
          <td>{[c.address, c.city, c.state, c.pincode].filter(Boolean).join(', ') || '-'}</td>
          <td>{c.totalOrders || 0}</td>
          <td>{money(c.totalSpent || 0)}</td>
          <td><span className="text-xs font-black bg-slate-100 px-3 py-1 rounded-full">{c.source}</span></td>
        </tr>)}</tbody>
      </table>
    </div>
  </AdminShell>;
}
