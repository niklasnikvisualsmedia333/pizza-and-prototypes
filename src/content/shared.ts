import type { Lang } from '../lib/language';

export type SharedContent = {
  brandLine: string;
  communityNav: string;
  eventNav: string;
  howNav: string;
  recapNav: string;
  companiesNav: string;
  aboutNav: string;
  companyBenefitsNav: string;
  companyFormatsNav: string;
  companyContactNav: string;
  companyPilotNav: string;
  communityCta: string;
  companyCta: string;
  privacy: string;
  imprint: string;
  footerLine: string;
  instagram: string;
  linkedin: string;
  whatsapp: string;
  languageLabel: string;
  menuOpen: string;
  menuClose: string;
  consentLabel: string;
  consentText: string;
  consentAccept: string;
  consentDecline: string;
  supportedBy: string;
  networkTitle: string;
  networkText: string;
};

export const sharedContent: Record<Lang, SharedContent> = {
  de: {
    brandLine: 'Builder-first Community',
    communityNav: 'Community',
    eventNav: 'Events',
    howNav: 'So funktioniert es',
    recapNav: 'Rückblick',
    companiesNav: 'Für Unternehmen',
    aboutNav: 'Über uns',
    companyBenefitsNav: 'Nutzen',
    companyFormatsNav: 'Formate',
    companyContactNav: 'Kontakt',
    companyPilotNav: 'Events',
    communityCta: 'Community beitreten',
    companyCta: 'Kontakt aufnehmen',
    privacy: 'Datenschutz',
    imprint: 'Impressum',
    footerLine: 'Echte Probleme, praktische Projekte und eine Builder-Community mit Wurzeln in Siegen.',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    languageLabel: 'Sprache',
    menuOpen: 'Navigation öffnen',
    menuClose: 'Navigation schließen',
    consentLabel: 'Analytics-Zustimmung',
    consentText:
      'Wir nutzen optionale Cookies für Google Analytics. Sie können abgelehnt werden. Anonyme Basisdaten werden unabhängig davon über Cloudflare Web Analytics erfasst.',
    consentAccept: 'Akzeptieren',
    consentDecline: 'Ablehnen',
    supportedBy: 'Unterstützt durch',
    networkTitle: 'Unser Netzwerk',
    networkText: 'Austausch, Eventbeiträge und Kontakte im Tech- und Gründungsumfeld verbinden uns mit diesen Organisationen.',
  },
  en: {
    brandLine: 'Builder-first community',
    communityNav: 'Community',
    eventNav: 'Events',
    howNav: 'How it works',
    recapNav: 'Recap',
    companiesNav: 'For companies',
    aboutNav: 'About',
    companyBenefitsNav: 'Benefits',
    companyFormatsNav: 'Formats',
    companyContactNav: 'Contact',
    companyPilotNav: 'Events',
    communityCta: 'Join the community',
    companyCta: 'Get in touch',
    privacy: 'Privacy',
    imprint: 'Imprint',
    footerLine: 'Real problems, practical projects and a builder-first community rooted in Siegen.',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    languageLabel: 'Language',
    menuOpen: 'Open navigation',
    menuClose: 'Close navigation',
    consentLabel: 'Analytics consent',
    consentText:
      'We use optional cookies for Google Analytics. They can be declined. Anonymous baseline data is collected separately through Cloudflare Web Analytics.',
    consentAccept: 'Accept',
    consentDecline: 'Decline',
    supportedBy: 'Supported by',
    networkTitle: 'Our Network',
    networkText: 'We connect with these organizations through exchanges, event contributions and contacts across the tech and startup community.',
  },
};
