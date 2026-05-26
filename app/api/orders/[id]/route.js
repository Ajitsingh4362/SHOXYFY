import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import Order from '@/models/Order';import {requireAdmin} from '@/lib/auth';
export async function PUT(req,{params}){requireAdmin();await connectDB();const order=await Order.findByIdAndUpdate(params.id,await req.json(),{new:true});return NextResponse.json(order)}
