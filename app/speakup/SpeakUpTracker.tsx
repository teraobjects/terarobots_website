'use client';

import { useEffect } from 'react';
import {
  buildSpeakUpWhatsAppHref,
  type FunnelAttribution,
} from './tracking';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    TERAROBOTS_PIXEL_ID?: string;
  }
}

const STORAGE_KEY = 'speakup_attribution_v1';

function readAttribution(): FunnelAttribution {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const incoming: FunnelAttribution = {};
  const keys: (keyof FunnelAttribution)[] = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'fbclid',
  ];
  for (const k of keys) {
    const val = params.get(k)?.trim();
    if (val) incoming[k] = val;
  }
  if (document.referrer) {
    try {
      const refHost = new URL(document.referrer).hostname;
      if (refHost && refHost !== window.location.hostname) {
        incoming.referrer = refHost;
      }
    } catch {
      // Ignore malformed referrer
    }
  }

  let stored: FunnelAttribution = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as FunnelAttribution;
  } catch {
    // Ignore storage errors
  }

  const merged = { ...stored, ...incoming };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors
  }
  return merged;
}

function sendWebhook(payload: Record<string, unknown>) {
  const endpoint = process.env.NEXT_PUBLIC_SPEAKUP_TRACKING_ENDPOINT;
  if (!endpoint || typeof window === 'undefined') return;
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
      return;
    }
    void fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}

function initMetaPixel(pixelId: string) {
  if (typeof window === 'undefined' || !pixelId || window.fbq) return;
  const fbqFn = function (...args: unknown[]) {
    if (fbqFn.callMethod) {
      fbqFn.callMethod(...args);
    } else {
      fbqFn.queue?.push(args);
    }
  } as NonNullable<Window['fbq']>;

  fbqFn.queue = [];
  fbqFn.loaded = true;
  fbqFn.version = '2.0';
  fbqFn.push = fbqFn;
  window.fbq = fbqFn;
  window._fbq = fbqFn;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', pixelId);
}

function emitEvent(
  metaStandardEvent: string | null,
  customEventName: string,
  details: Record<string, unknown>
) {
  if (typeof window === 'undefined') return;

  if (window.fbq) {
    if (metaStandardEvent) {
      window.fbq('track', metaStandardEvent, details);
    }
    window.fbq('trackCustom', customEventName, details);
  }

  if (window.gtag) {
    window.gtag('event', customEventName, details);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: customEventName,
      ...details,
    });
  }

  sendWebhook({
    event: customEventName,
    meta_event: metaStandardEvent,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
    ...details,
  });
}

export default function SpeakUpTracker() {
  useEffect(() => {
    const attribution = readAttribution();
    const params = new URLSearchParams(window.location.search);

    const pixelId =
      process.env.NEXT_PUBLIC_META_PIXEL_ID ||
      params.get('pixel_id')?.trim() ||
      window.TERAROBOTS_PIXEL_ID ||
      '';

    if (pixelId) {
      initMetaPixel(pixelId);
      window.fbq?.('track', 'PageView');
    }

    // Attach real UTM/campaign ref tag to WhatsApp links so enquiries carry source attribution
    const attributedHref = buildSpeakUpWhatsAppHref(attribution);
    const waLinks = document.querySelectorAll<HTMLAnchorElement>(
      'a[data-track-cta="whatsapp"]'
    );
    waLinks.forEach((link) => {
      link.href = attributedHref;
    });

    emitEvent('ViewContent', 'SpeakUP_Landing_View', {
      content_name: 'SpeakUP Communication Readiness Program',
      content_category: 'Course Landing Page',
      ...attribution,
    });

    // Optional registration confirmation parameter (?registered=1)
    if (params.get('registered') === '1' || params.get('enrolled') === '1') {
      emitEvent('CompleteRegistration', 'SpeakUP_Registration_Confirmed', {
        content_name: 'SpeakUP Free Introductory Session',
        ...attribution,
      });
    }

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[data-track-cta]'
      );
      if (!target) return;

      const ctaType = target.dataset.trackCta || 'cta';
      const ctaLocation = target.dataset.trackLocation || 'unknown';
      const eventDetails = {
        cta_type: ctaType,
        cta_location: ctaLocation,
        link_url: target.href,
        content_name: 'SpeakUP Free Introductory Session',
        ...attribution,
      };

      if (ctaType === 'whatsapp') {
        emitEvent('Lead', 'SpeakUP_WhatsApp_Click', eventDetails);
        if (window.fbq) {
          window.fbq('track', 'InitiateCheckout', eventDetails);
        }
      } else if (ctaType === 'phone') {
        emitEvent('Contact', 'SpeakUP_Phone_Click', eventDetails);
      } else {
        emitEvent(null, 'SpeakUP_CTA_Click', eventDetails);
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
