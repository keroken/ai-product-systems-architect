import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { profile } from '@/content/profile';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://kenichishinagawa.com'),
  title: {
    default: 'Kenichi Shinagawa - Frontend Platform & Design Systems',
    template: '%s | Kenichi Shinagawa',
  },
  description:
    'Staff Frontend Platform Engineer focused on design systems, platform strategy, and AI-native developer experience. Open to relocation to Vancouver, BC.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://kenichishinagawa.com',
    title: 'Kenichi Shinagawa - Frontend Platform & Design Systems',
    description: profile.introduction,
    siteName: 'Kenichi Shinagawa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kenichi Shinagawa - Frontend Platform & Design Systems',
    description: profile.introduction,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
