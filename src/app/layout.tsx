import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Haris Laeeq | Software Engineer & AI Developer',
  description: 'Syed Muhammad Haris Laeeq is a software engineer, full-stack developer and AI engineer based in Islamabad, Pakistan. Explore projects, experience and skills.',
  authors: [{ name: 'Syed Muhammad Haris Laeeq' }],
  openGraph: {
    title: 'Haris Laeeq | Software Engineer & AI Developer',
    description: 'Portfolio of full-stack development, AI projects and professional experience.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
