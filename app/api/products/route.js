import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import Product from '@/models/Product';import {requireAdmin} from '@/lib/auth';
export async function GET(){await connectDB();return NextResponse.json(await Product.find().sort({createdAt:-1}))}
export async function POST(req){requireAdmin();await connectDB();const body=await req.json();const product=await Product.create(body);return NextResponse.json(product,{status:201})}
