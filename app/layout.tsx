import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/bevan/400.css';
import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import '@fontsource/xanh-mono/400.css';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { business } from '../content/business';
import { site } from '../lib/site';
import { absoluteUrl } from '../lib/paths';
import './tailwind.input.css';

const ogImageUrl = absoluteUrl('/og.png');

export const metadata: Metadata = {
  title: { default: business.name, template: `%s — ${business.name}` },
  description: site.description || business.description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: business.name,
    title: business.name,
    description: site.description || business.description,
    ...(ogImageUrl
      ? { images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Tiled steam laundry pressing room with hanging claim tags' }] }
      : {}),
  },
  twitter: {
    card: 'summary_large_image',
    ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="bg-paper-grain text-ink antialiased">
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
