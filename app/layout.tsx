import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HAMSTER',
  description: 'منصة فيديو عربية',
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
