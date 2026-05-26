'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { money } from '@/lib/utils';

export default function Checkout() {
  const [items, setItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [promoCode, setPromoCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', state: '', pincode: '' });
  const router = useRouter();

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem('cart') || '[]'));
    const u = JSON.parse(localStorage.getItem('shoxyfy_user') || 'null');
    if (u) setForm(f => ({ ...f, name: u.name || '', email: u.email || '', phone: u.phone || '', address: u.address || '', city: u.city || '', state: u.state || '', pincode: u.pincode || '' }));
  }, []);

  const subtotal = useMemo(() => items.reduce((a, i) => a + Number(i.salePrice || i.price || 0) * Number(i.qty || 1), 0), [items]);

  async function place() {
    if (!items.length) return toast.error('Cart is empty');
    if (!form.name || !form.phone || !form.address) return toast.error('Name, phone and address are required');

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer: form, items, paymentMethod, promoCode })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Order failed');

      if (paymentMethod === 'Razorpay') {
        if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) throw new Error('Razorpay key missing. Use COD for now or add Razorpay keys.');
        const rz = await fetch('/api/razorpay/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: data.order.total })
        }).then(r => r.json());

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: rz.amount,
          currency: 'INR',
          name: 'Shoxyfy',
          order_id: rz.id,
          handler: async function (resp) {
            await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...resp, orderDbId: data.order._id })
            });
            localStorage.removeItem('cart');
            dispatchEvent(new Event('cart-updated'));
            router.push(`/order-success?id=${data.order._id}`);
          }
        };
        new window.Razorpay(options).open();
      } else {
        localStorage.removeItem('cart');
        dispatchEvent(new Event('cart-updated'));
        toast.success('Order placed successfully');
        router.push(`/order-success?id=${data.order._id}`);
      }
    } catch (error) {
      toast.error(error.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  }

  return <main className="mx-auto max-w-6xl px-4 py-10"><script src="https://checkout.razorpay.com/v1/checkout.js" /><h1 className="text-4xl font-black mb-8">Checkout</h1><div className="grid gap-8 md:grid-cols-[1fr_360px]"><div className="card p-6 grid gap-4"><h2 className="text-2xl font-black">Customer Details</h2>{Object.keys(form).map(k => <input key={k} className="input" placeholder={k[0].toUpperCase() + k.slice(1)} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />)}<select className="input" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}><option>COD</option><option>Razorpay</option></select></div><div className="card p-6 h-fit"><h2 className="text-2xl font-black">Order Summary</h2>{items.map((i, idx) => <div key={i._id || i.slug || idx} className="flex justify-between py-2 border-b"><span>{i.name} x {i.qty}</span><b>{money(Number(i.salePrice || i.price || 0) * Number(i.qty || 1))}</b></div>)}<input className="input mt-4" placeholder="Promo code" value={promoCode} onChange={e => setPromoCode(e.target.value.toUpperCase())} /><div className="mt-4 flex justify-between text-xl"><span>Total</span><b>{money(subtotal)}</b></div><button onClick={place} disabled={loading} className="premium-btn-buy mt-5 w-full px-6 py-4 font-black uppercase rounded-xl disabled:opacity-60">{loading ? 'Placing...' : 'Place Order'}</button></div></div></main>;
}
