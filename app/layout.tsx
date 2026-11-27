import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://terarobots.in'),
  title: 'TeraRobots India — Powering Industry 4.0 Era',
  description:
    'TeraRobots - Empowering Industry 4.0 with Robotics, Automation, IoT, AI, and 3D printing. Experience immersive VR and STEM Field Trips.',
  keywords: [
    'TeraRobots',
    'TeraRobots India',
    'Industry 4.0',
    'Robotics',
    'Automation',
    'IoT',
    'AI',
    '3D printing',
    'STEM Field Trip',
    'VR Experiences',
    'Kochi',
    'Kakkanad',
  ],
  authors: [{ name: 'TeraRobots India' }],
  icons: {
    icon: [{ url: '/assets/images/logo-icon.webp', type: 'image/webp' }],
  },
  verification: {
    other: {
      'facebook-domain-verification': '2elpj2e9mm1nv83d6ixbzzrau2j64o',
    },
  },
  openGraph: {
    type: 'website',
    title: 'TeraRobots India — Powering Industry 4.0 Era',
    description:
      'Empowering Industry 4.0 with Robotics, Automation, IoT, AI, and 3D printing.',
    images: ['/assets/images/tech-showcase.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

