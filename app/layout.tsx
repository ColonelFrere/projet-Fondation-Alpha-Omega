import { Oswald, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler';
import { SkipLink } from '@/components/skip-link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import type { Viewport } from 'next';

export const dynamic = 'force-dynamic';

const oswald = Oswald({ subsets: ['latin'], weight: ['700'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: {
    default: 'Grand Forum de l\'Éducation 2027 — Fondation AlphaOmega',
    template: '%s | Grand Forum de l\'Éducation 2027',
  },
  description: '2e édition du Grand Forum de l\'Éducation — 13 octobre 2027 — Maison de la Radio, Paris. Débats citoyens gratuits sur l\'avenir de l\'école.',
  icons: {
    icon: '/favicon-v2.svg',
    shortcut: '/favicon-v2.svg',
    apple: '/icon-192-v2.png',
  },
  openGraph: {
    type: 'website',
    title: 'Grand Forum de l\'Éducation 2027',
    description: '13 octobre 2027 — Maison de la Radio, Paris. Débats citoyens gratuits.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  appleWebApp: {
    capable: true,
    title: 'Forum Éducation',
  },
};

export const viewport: Viewport = {
  themeColor: '#5219AD',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" />
      </head>
      <body className={`${oswald.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SkipLink />
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <Toaster />
          <ChunkLoadErrorHandler />
        </ThemeProvider>
      </body>
    </html>
  );
}
