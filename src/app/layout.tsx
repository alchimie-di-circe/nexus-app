import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/shared/providers/theme-provider';
import { Navbar } from '@/widgets/navbar';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8fc' },
    { media: '(prefers-color-scheme: dark)',  color: '#0d0d14' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nexus-app.vercel.app'),
  title: { default: 'Nexus App', template: '%s | Nexus App' },
  description: 'Aplicación web de nueva generación con Next.js 15, animaciones fluidas y AI integrada.',
  keywords: ['nextjs', 'react', 'typescript', 'tailwind', 'ai', 'pwa'],
  authors: [{ name: 'Nexus Team' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://nexus-app.vercel.app',
    siteName: 'Nexus App',
    title: 'Nexus App',
    description: 'Experiencia web de nueva generación.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Nexus App' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus App',
    description: 'Experiencia web de nueva generación.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
