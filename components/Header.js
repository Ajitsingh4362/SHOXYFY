'use client';
import { whatsappLink } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Header() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const up = () =>
      setCount(
        JSON.parse(localStorage.getItem('cart') || '[]').reduce(
          (a, i) => a + i.qty,
          0
        )
      );

    const loadUser = () =>
      setUser(JSON.parse(localStorage.getItem('shoxyfy_user') || 'null'));

    up();
    loadUser();

    addEventListener('cart-updated', up);
    addEventListener('user-updated', loadUser);

    return () => {
      removeEventListener('cart-updated', up);
      removeEventListener('user-updated', loadUser);
    };
  }, []);

  return (
    <>
      <div className="top-strip overflow-hidden">
        <div className="h-9 flex items-center whitespace-nowrap">
          <div className="marquee-track px-4">
            <span>🎁 Premium toys, gifts, keychains & accessories</span>
            <span>📞 +91 85870 91368</span>
            <span>📍 S /27 Shalimar Garden, Sahibabad Ghaziabad</span>
            <span>🚚 Fast order processing</span>
            <span>💳 Razorpay / COD available</span>
            <span>🎁 Premium toys, gifts, keychains & accessories</span>
            <span>📞 +91 85870 91368</span>
            <span>📍 S /27 Shalimar Garden, Sahibabad Ghaziabad</span>
            <span>🚚 Fast order processing</span>
            <span>💳 Razorpay / COD available</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-3 md:px-4 h-20 flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-2 md:gap-3 min-w-0">
            <Image
              src="/shoxyfy-logo.png"
              alt="Shoxyfy"
              width={58}
              height={58}
              className="w-12 h-12 md:w-[58px] md:h-[58px] object-contain"
            />

            <div className="min-w-0">
              <div className="text-lg md:text-2xl font-black tracking-wide text-[#111111] leading-tight">
                SHOXY<span className="text-[#D4AF37]">FY</span>
              </div>

              <div className="text-[8px] md:text-[10px] tracking-[.28em] md:tracking-[.38em] uppercase text-slate-500">
                Premium Store
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link className="nav-link" href="/">Home</Link>
            <Link className="nav-link" href="/shop">Products⌄</Link>
            <Link className="nav-link" href="/about">About</Link>
            <Link className="nav-link" href="/contact">Contact</Link>
          </nav>

          <div className="flex items-center gap-3 md:gap-4">

            {user ? (
              <Link
                href="/profile"
                className="hidden md:inline-flex px-4 py-2 bg-[#111111] text-white font-black rounded-full"
              >
                Hi, {user.name?.split(' ')[0] || 'User'}
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden md:inline-flex px-4 py-2 bg-[#D4AF37] text-[#111111] font-black rounded-full"
              >
                Sign In
              </Link>
            )}

            <Link href="/shop" className="text-2xl">
              ⌕
            </Link>

            <Link href="/admin" className="hidden md:inline-flex text-xl">
              ♙
            </Link>

            <Link href="/cart" className="relative text-2xl">
              ▣
              <span className="absolute -top-3 -right-3 bg-[#8A1538] text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-black">
                {count}
              </span>
            </Link>

          </div>
        </div>
      </header>
      <a href={whatsappLink()} className="whatsapp-float" aria-label="WhatsApp">
  ☘
</a>
    </>
  );
}