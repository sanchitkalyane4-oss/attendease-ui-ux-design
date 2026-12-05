import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const siteUrl =
  process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
    ? process.env.APP_URL
    : undefined;

const siteTitle = 'Sanchit Kalyane – AI & ML Student | Frontend Developer';
const siteDescription =
  'Portfolio of Sanchit Kalyane, B.Tech Computer Science Engineering (AI & ML) student at REVA University, Bengaluru. Explore projects, technical skills, and resume.';

export const viewport: Viewport = {
  themeColor: '#060B18',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Sanchit Kalyane',
    'AI & ML Student',
    'Frontend Developer',
    'REVA University Bengaluru',
    'React Developer Portfolio',
    'Computer Science Engineering',
  ],
  authors: [{ name: 'Sanchit Kalyane', url: 'https://github.com/sanchitkalyane4-oss' }],
  creator: 'Sanchit Kalyane',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sanchit Kalyane Portfolio',
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sanchit Kalyane',
    jobTitle: 'AI & ML Student | Frontend Developer | Aspiring Software Engineer',
    email: 'mailto:sanchitkalyane4@gmail.com',
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'REVA University, Bengaluru',
    },
    sameAs: [
      'https://github.com/sanchitkalyane4-oss',
      'https://www.linkedin.com/in/sanchit-kalyane-53885831b',
    ],
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#060B18] text-slate-200 antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
