'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PixelPageView() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    // The inline pixel sends the initial page view before hydration.
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.fbq?.('track', 'PageView');
    }
  }, [pathname]);

  return null;
}
