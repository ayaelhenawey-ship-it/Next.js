import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import SessionWrapper from '@/components/SessionWrapper';

export const metadata: Metadata = {
  title: 'Day1 Task',
  description: 'Next.js Auth + Rendering Demo',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionWrapper>
          <Navbar />
          <main className="p-8">{children}</main>
        </SessionWrapper>
      </body>
    </html>
  );
}
