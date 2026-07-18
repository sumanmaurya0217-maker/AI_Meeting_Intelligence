import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SalesPilot AI',
  description: 'Enterprise meeting intelligence for revenue teams',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
