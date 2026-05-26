import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import Customer from '@/models/Customer';

function publicUser(user) {
  return {
    _id: user._id,
    name: user.name,
    phone: user.phone,
    email: user.email,
    address: user.address || '',
    city: user.city || '',
    state: user.state || '',
    pincode: user.pincode || ''
  };
}

export async function POST(req) {
  try {
    await connectDB();
    const { name, phone, email, password } = await req.json();

    if (!name || !phone || !email || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (password.length < 4) {
      return NextResponse.json({ error: 'Password should be at least 4 characters' }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) return NextResponse.json({ error: 'Account already exists' }, { status: 409 });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, phone, email: normalizedEmail, password: hashedPassword });

    await Customer.findOneAndUpdate(
      { email: normalizedEmail },
      { name, phone, email: normalizedEmail },
      { upsert: true, new: true }
    );

    return NextResponse.json({ user: publicUser(user) }, { status: 201 });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Signup failed. Please check MongoDB connection.' }, { status: 500 });
  }
}
