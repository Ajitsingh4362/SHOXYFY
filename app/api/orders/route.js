import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import Order from '@/models/Order';
import Customer from '@/models/Customer';
import PromoCode from '@/models/PromoCode';
import User from '@/models/User';

export async function GET() {
  await connectDB();
  return NextResponse.json(await Order.find().sort({ createdAt: -1 }));
}

export async function POST(req) {
  try {
    await connectDB();
    const { customer, items, paymentMethod = 'COD', promoCode } = await req.json();

    if (!customer?.name || !customer?.phone || !customer?.address) {
      return NextResponse.json({ error: 'Name, phone and address are required' }, { status: 400 });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const cleanItems = items.map((i) => {
      const unitPrice = Number(i.salePrice || i.price || 0);
      const qty = Number(i.qty || 1);
      const item = {
        name: i.name || 'Product',
        price: unitPrice,
        qty,
        image: i.images?.[0] || i.image || ''
      };
      if (i._id && mongoose.Types.ObjectId.isValid(i._id)) item.product = i._id;
      return item;
    });

    const subtotal = cleanItems.reduce((a, i) => a + i.price * i.qty, 0);
    let discount = 0;

    if (promoCode) {
      const p = await PromoCode.findOne({ code: promoCode.toUpperCase(), active: true });
      if (p && (!p.expiryDate || new Date(p.expiryDate) > new Date())) {
        discount = p.type === 'percentage' ? Math.round((subtotal * p.value) / 100) : Number(p.value || 0);
      }
    }

    const total = Math.max(0, subtotal - discount);
    const order = await Order.create({
      customer,
      items: cleanItems,
      subtotal,
      discount,
      total,
      promoCode,
      paymentMethod,
      paymentStatus: 'Pending'
    });

    const customerKey = customer.email ? { email: customer.email.toLowerCase().trim() } : { phone: customer.phone };
    await Customer.findOneAndUpdate(
      customerKey,
      { ...customer, email: customer.email?.toLowerCase().trim(), $inc: { totalOrders: 1, totalSpent: total } },
      { upsert: true, new: true }
    );

    if (customer.email) {
      await User.findOneAndUpdate(
        { email: customer.email.toLowerCase().trim() },
        { $inc: { totalOrders: 1, totalSpent: total }, $set: { ...customer, email: customer.email.toLowerCase().trim() } },
        { new: true }
      );
    }

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('Order create error:', error);
    return NextResponse.json({ error: error.message || 'Order failed' }, { status: 500 });
  }
}
