import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import PromoCode from '@/models/PromoCode';import {requireAdmin} from '@/lib/auth';
export async function GET(){requireAdmin();await connectDB();return NextResponse.json(await PromoCode.find().sort({createdAt:-1}))}
export async function POST(req){requireAdmin();await connectDB();const p=await PromoCode.create(await req.json());return NextResponse.json(p,{status:201})}
