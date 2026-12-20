import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { SiteHeader } from '@/components/SiteHeader';
import { profile } from '@/content/profile';
import './globals.css';
import { preferenceBootstrap } from '@/design-system/preferences';

export const metadata: Metadata = {
  metadataBase: new URL('https://kenichishinagawa.com'),
  title: {
    default: 'Kenichi Shinagawa - Design Systems & AI-Native Developer Platforms',
    template: '%s | Kenichi Shinagawa',
  },
  description:
    'Frontend platform engineer focused on design systems architecture, AI-native developer experience, and platform intelligence. Open to relocation to Vancouver, BC.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://kenichishinagawa.com',
    title: 'Kenichi Shinagawa - Design Systems & AI-Native Developer Platforms',
    description: profile.introduction,
    siteName: 'Kenichi Shinagawa',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kenichi Shinagawa - Design Systems & AI-Native Developer Platforms',
    description: profile.introduction,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="vancouver" data-mode="system" suppressHydrationWarning className="h-full antialiased" data-scroll-behavior="smooth">
      <head><script dangerouslySetInnerHTML={{__html:preferenceBootstrap}} /></head>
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
