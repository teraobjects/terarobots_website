import type { Metadata, Viewport } from 'next';
import PixelPageView from './PixelPageView';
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
      <head>
        <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '3422759897927438');
fbq('track', 'PageView');` }} />
      </head>
      <body>
        <PixelPageView />
        {children}
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=3422759897927438&ev=PageView&noscript=1" />
        </noscript>
      </body>
    </html>
  );
}

