import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { siteConfig } from '@/data/portfolio';
import Providers from '@/components/Providers';
import './globals.css';

/* ── Self-hosted Fonts via next/font ── */

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

/* ── Metadata (SEO / OG / Twitter Cards / robots) ── */

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: '/profile.jpg',
        width: 512,
        height: 512,
        alt: `${siteConfig.name} — ISE Student & IT Specialist`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/profile.jpg'],
    creator: '@diyarnzar',
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👨‍💻</text></svg>",
  },
};

/* ── Root Layout ── */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`} suppressHydrationWarning>
      <body className="overflow-x-hidden antialiased" suppressHydrationWarning>
        {/*
          Blocking inline script — prevents "flash of incorrect theme".
          Runs before React hydrates so body.light is set immediately.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem('theme')==='light';if(l){document.body.classList.add('light');document.documentElement.classList.remove('dark')}}catch(e){}})()`,
          }}
        />
        {/* Skip to Content — A11y */}
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        {/* JSON-LD Structured Data — SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  name: siteConfig.name,
                  url: siteConfig.url,
                  description: siteConfig.description,
                },
                {
                  '@type': 'Person',
                  name: siteConfig.name,
                  url: siteConfig.url,
                  email: siteConfig.email,
                  jobTitle: 'ISE Student & IT Specialist',
                  sameAs: [
                    siteConfig.github,
                    siteConfig.linkedin,
                    siteConfig.instagram,
                  ],
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Soran',
                    addressRegion: 'Hawler',
                    addressCountry: 'IQ',
                  },
                },
              ],
            }),
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
