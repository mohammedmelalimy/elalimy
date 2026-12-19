// app/layout.tsx
import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteHeader from '@/components/site-header';
import SiteFooter from '../components/site-footer';
import { profile, siteUrl } from '@/lib/portfolio';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Mohammed Elalimy | Full-Stack Software Engineer', template: '%s | Mohammed Elalimy' },
  description: 'Full-stack software engineer specializing in React, Next.js, TypeScript and Node.js. Explore engineering projects and selected client work.',
  openGraph: { type: 'website', siteName: 'Mohammed Elalimy', title: 'Mohammed Elalimy | Full-Stack Software Engineer', description: 'Engineering projects, client work, experience and CV.' },
  twitter: { card: 'summary', title: 'Mohammed Elalimy | Full-Stack Software Engineer', description: 'React, Next.js, TypeScript, Node.js. Explore projects and experience.' }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script src="/theme-init.js" strategy="beforeInteractive" />
      </head>
      <body className="bg-[#050B12] text-white antialiased light:bg-[#F7FAFC] light:text-[#122638]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          jobTitle: profile.title,
          url: siteUrl,
          sameAs: [profile.github, profile.linkedin],
        }).replace(/</g, '\\u003c') }} />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[100] focus:rounded-lg focus:bg-[#06B6D4] focus:px-4 focus:py-2 focus:text-[#061018]">Skip to content</a>
        <SiteHeader />

        <main id="main-content" className="pt-20">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
