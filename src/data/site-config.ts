import rawConfig from '@/config/client.config.json';
import type { ClientConfig, NavItem, SiteConfig } from '@/types/ceylon';

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menus', href: '#menus' },
  { label: 'Catering', href: '#catering' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const eventTypes: string[] = [
  'Wedding Reception',
  'Poruwa & Engagement Celebration',
  'Birthday or Milestone Party',
  'Private Family Gathering',
  'Corporate Lunch or Hospitality',
  'Cultural or Community Event',
  'Short Eats Platter Order',
  'Other Celebration',
];

export const guestCountPresets: string[] = [
  '20–40 guests',
  '40–80 guests',
  '80–150 guests',
  '150–250 guests',
  '250+ guests',
];

export const deliveryOptions: string[] = [
  'Venue Delivery & Setup',
  'Drop-Off Delivery Only',
  'Collection by Arrangement',
  'Unsure — Please Advise',
];

export const clientConfig: ClientConfig = rawConfig as ClientConfig;

export const siteConfig: SiteConfig = {
  ...clientConfig,
  navigation: navigationItems,
  eventTypes,
  guestCountPresets,
  deliveryOptions,
};

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}
