import ProductCard from './ProductCard';
export default function ProductGrid({products=[]}){if(!products.length)return <div className="card p-10 text-center text-slate-500">No products found.</div>;return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{products.map(p=><ProductCard key={p._id} product={JSON.parse(JSON.stringify(p))}/>)}</div>}
