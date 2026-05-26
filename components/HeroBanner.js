'use client';
import Image from 'next/image';import {useEffect,useState} from 'react';
const banners=[
'/header-premium-gifts.svg',
'/header-toys.svg',
'https://res.cloudinary.com/dsgougicp/image/upload/w_1200,h_700,c_fit,q_auto,f_auto/v1779817963/shoxyfy/hosmd0ffywncxcjro9q1.png'
];
export default function HeroBanner() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIdx((i) => (i + 1) % banners.length),
      2600
    );

    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative">
      <div className="absolute inset-4 rounded-full bg-[#ff8a00]/20 blur-3xl"></div>

      <div className="relative rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl bg-white/5">
        <Image
          src={banners[idx]}
          alt="Shoxyfy premium header"
          width={720}
          height={580}
          priority
          className="hero-slider-img w-full h-auto"
        />
      </div>

      <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            aria-label={`Banner ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === idx ? 'w-9 bg-[#D4AF37]' : 'w-2.5 bg-white/60'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}