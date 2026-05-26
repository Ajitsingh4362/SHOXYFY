export const dynamic='force-dynamic';
import {redirect} from 'next/navigation';import AdminShell from '@/components/AdminShell';import {requireAdmin} from '@/lib/auth';import {connectDB} from '@/lib/db';import Product from '@/models/Product';import ProductAdminClient from './ProductAdminClient';
export default async function Products(){try{requireAdmin()}catch(e){redirect('/admin/login')}await connectDB();const products=JSON.parse(JSON.stringify(await Product.find().sort({createdAt:-1})));return <AdminShell><ProductAdminClient products={products}/></AdminShell>}
