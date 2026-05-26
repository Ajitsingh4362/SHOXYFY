import {NextResponse} from 'next/server';import {getRazorpay} from '@/lib/razorpay';
export async function POST(req){const {amount}=await req.json();const order=await getRazorpay().orders.create({amount:Math.round(amount*100),currency:'INR',receipt:'shoxyfy_'+Date.now()});return NextResponse.json(order)}
