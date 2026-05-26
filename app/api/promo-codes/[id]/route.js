import {NextResponse} from 'next/server';import {connectDB} from '@/lib/db';import PromoCode from '@/models/PromoCode';import {requireAdmin} from '@/lib/auth';
export async function PUT(req,{params}){requireAdmin();await connectDB();return NextResponse.json(await PromoCode.findByIdAndUpdate(params.id,await req.json(),{new:true}))}
export async function DELETE(req,{params}){requireAdmin();await connectDB();await PromoCode.findByIdAndDelete(params.id);return NextResponse.json({ok:true})}
