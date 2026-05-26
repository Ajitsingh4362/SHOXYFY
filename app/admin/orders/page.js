export const dynamic='force-dynamic';
import {redirect} from 'next/navigation';import AdminShell from '@/components/AdminShell';import {requireAdmin} from '@/lib/auth';import {connectDB} from '@/lib/db';import Order from '@/models/Order';import OrdersClient from './OrdersClient';
export default async function Orders(){try{requireAdmin()}catch(e){redirect('/admin/login')}await connectDB();const orders=JSON.parse(JSON.stringify(await Order.find().sort({createdAt:-1})));return <AdminShell><OrdersClient orders={orders}/></AdminShell>}
