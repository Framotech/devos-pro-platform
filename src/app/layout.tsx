import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Willfort Labs | Software Engineering & DevOps',
  description: 'Building production-grade systems — from containers to cloud.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Willfort Labs | Software Engineering & DevOps',
    description: 'Building production-grade systems — from containers to cloud.',
    images: [
      {
        url: '/logo.png',
        width: 1608,
        height: 360,
        alt: 'Willfort Labs',
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider signInUrl="/admin/sign-in" afterSignOutUrl="/">
      <html
        lang="en"
        className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
        suppressHydrationWarning
      >
        <body className="antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
