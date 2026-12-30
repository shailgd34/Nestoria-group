import type { Metadata } from 'next';
import { Host_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { BrandPreloader } from '@/components/shared/BrandPreloader';
import { FloatingControlsDock } from '@/components/shared/FloatingControlsDock';
import { PreloaderProvider } from '@/components/shared/PreloaderProvider';
import { SmoothScrollProvider } from '@/components/shared/SmoothScrollProvider';
import { INTRO_SEEN_STORAGE_KEY } from '@/constants';
import { siteConfig } from '@/config/site';
import '@/styles/globals.css';

const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-host-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

const INTRO_PREPAINT_SCRIPT = `(function(){try{if(!localStorage.getItem('${INTRO_SEEN_STORAGE_KEY}')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-intro-pending','true');document.documentElement.setAttribute('data-hero-pending','true');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={hostGrotesk.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <PreloaderProvider>
            <BrandPreloader />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingControlsDock />
          </PreloaderProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
