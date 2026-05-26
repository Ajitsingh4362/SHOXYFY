import './globals.css';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
export const metadata={title:'Shoxyfy - Keys, Toys & More',description:'Premium toys, keychains, gifts, accessories and lifestyle products.'};
export default function RootLayout({children}){return <html lang="en"><body><Toaster position="top-center"/><Header/>{children}<Footer/></body></html>}
