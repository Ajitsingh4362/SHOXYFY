# Shoxyfy Ecommerce Website

Premium Next.js 14 ecommerce website for Shoxyfy — toys, keychains, gifts, accessories and small lifestyle products.

## Tech Stack
- Next.js 14 App Router
- JavaScript
- Tailwind CSS
- MongoDB + Mongoose
- Cloudinary image upload
- Secure custom admin auth with HTTP-only JWT cookie
- Razorpay + COD checkout
- Vercel-ready

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open: `http://localhost:3000`

## Environment Variables
Fill `.env.local`:

```env
MONGODB_URI=your_mongodb_connection
NEXTAUTH_SECRET=your_long_secret
ADMIN_EMAIL=admin@shoxyfy.com
ADMIN_PASSWORD=admin123
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=918587091368
```

## Seed Products

```bash
npm run seed
```

## Admin
- URL: `/admin/login`
- Credentials come from `.env.local`

## Main Features
- Home, shop, product detail, cart, checkout, order success
- Admin dashboard, products, orders, customers, promo codes
- Product image upload to Cloudinary
- COD and Razorpay checkout
- WhatsApp floating waving button
- Policy pages: About, Contact, Terms, Privacy, Shipping, Refund & Return

## Deploy on Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy


## Forgot Password Email
For production password reset emails on Vercel, add these environment variables:

```env
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=Shoxyfy <support@yourdomain.com>
```

Without RESEND_API_KEY, the local demo returns a reset link on the forgot password page for testing.
