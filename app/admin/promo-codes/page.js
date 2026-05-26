export const dynamic='force-dynamic';
import {redirect} from 'next/navigation';import AdminShell from '@/components/AdminShell';import {requireAdmin} from '@/lib/auth';import {connectDB} from '@/lib/db';import PromoCode from '@/models/PromoCode';import PromoClient from './PromoClient';
export default async function Promo(){try{requireAdmin()}catch(e){redirect('/admin/login')}await connectDB();const codes=JSON.parse(JSON.stringify(await PromoCode.find().sort({createdAt:-1})));return <AdminShell><PromoClient codes={codes}/></AdminShell>}
