import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SGIndians - Professional Room Finding Service in Singapore',
  description: 'Professional room finding service helping Indians and expats secure the perfect rental accommodation in Singapore. Expert lease negotiation, verified listings, and personalized relocation support.',
  keywords: ['room finding Singapore', 'rental service Singapore', 'Indian expats Singapore', 'lease negotiation', 'room rental Singapore', 'accommodation Singapore'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
