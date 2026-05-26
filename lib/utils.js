export const money=(n=0)=>`₹${Number(n||0).toLocaleString('en-IN')}`;
export const whatsappLink=(text='Hi Shoxyfy, I need help')=>`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'918587091368'}?text=${encodeURIComponent(text)}`;
export const categories=['Toys','Keychains','Gifts','Accessories','Lifestyle','Kids'];
export const categoryImages={Toys:'/cat-toys.svg',Keychains:'/cat-keys.svg',Gifts:'/cat-gifts.svg',Accessories:'/cat-accessories.svg',Lifestyle:'/toy-bag.svg',Kids:'/cat-toys.svg'};
export function slugify(s){return s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
