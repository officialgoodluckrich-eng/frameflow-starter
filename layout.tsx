import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Frameflow — Make your next movie',
  description: 'A creative space for imagining and making AI-powered films.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
