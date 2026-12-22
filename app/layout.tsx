import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Surya Saloon | Premium Grooming & Barber Studio in Erode',
  description: 'Discover precision haircuts, skin fades, beard detailing and premium grooming at Surya Saloon. Explore our work and reserve your appointment in Erode, Tamil Nadu.',
  keywords: ['Surya Saloon', 'barber Erode', 'skin fade Erode', 'men grooming', 'classic haircut', 'beard detailing'],
  openGraph: { title: 'Surya Saloon â€” Stay Sharp. Look Legendary.', description: 'Premium grooming. Precision cuts. Unmatched confidence.', type: 'website' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

