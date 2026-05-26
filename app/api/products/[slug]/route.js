import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import Product from '@/models/Product';import {requireAdmin} from '@/lib/auth';
export async function GET(req,{params}){await connectDB();const p=await Product.findOne({slug:params.slug});return p?NextResponse.json(p):NextResponse.json({error:'Not found'},{status:404})}
export async function PUT(req,{params}){requireAdmin();await connectDB();const p=await Product.findOneAndUpdate({slug:params.slug},await req.json(),{new:true});return NextResponse.json(p)}
export async function DELETE(req,{params}){requireAdmin();await connectDB();await Product.findOneAndDelete({slug:params.slug});return NextResponse.json({ok:true})}
