export interface FunnelAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  referrer?: string;
}

const WHATSAPP_NUMBER = '918089637009';
const BASE_WHATSAPP_TEXT =
  'Hello TeraRobots India, I would like to reserve my FREE SpeakUP Introductory Session (Saturday, 11:00 AM at Kakkanad).';

export function buildSpeakUpWhatsAppHref(attribution?: FunnelAttribution): string {
  const parts: string[] = [];
  if (attribution?.utm_source) parts.push(attribution.utm_source);
  if (attribution?.utm_campaign) parts.push(attribution.utm_campaign);
  const tag = parts.length > 0 ? ` [Ref: ${parts.join(' / ')}]` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${BASE_WHATSAPP_TEXT}${tag}`)}`;
}
