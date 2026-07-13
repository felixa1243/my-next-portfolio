import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Rajiph Iqbal Ghandi | Fullstack Developer',
  description:
    'Fullstack Developer portfolio for Rajiph Iqbal Ghandi, dedicated to building high-performance digital products by bridging complex backend logic with fluid, user-centric interfaces.',
  keywords: [
    'Rajiph Iqbal Ghandi',
    'Fullstack Developer',
    'Backend Engineer',
    'Go Fiber',
    'Laravel',
    'gRPC Microservices',
    'Web Developer Portfolio',
    'Bandung',
  ],
  authors: [{ name: 'Rajiph Iqbal Ghandi' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-black text-slate-100 flex flex-col antialiased">
        {children}
        
        {/* GSAP & ScrollTrigger Plugins via CDN */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
