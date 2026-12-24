import { ASSETS, EVENT_MEDIA } from './assets';
import { SITE } from './site';

export type EventStatus = 'past' | 'upcoming' | 'draft';
export type RegistrationStatus = 'closed' | 'open' | 'waitlist' | 'sold_out';

const recapAlts = {
  1: { de: 'Ein Teilnehmer erklärt seine Idee vor einem Board mit Notizzetteln.', en: 'A participant explains his idea in front of a board covered in sticky notes.' },
  2: { de: 'Sebastian Klietsch spricht vor dem Publikum neben einem TMP-Banner.', en: 'Sebastian Klietsch addresses the audience beside a TMP banner.' },
  3: { de: 'Sebastian Klietsch mit Mikrofon vor der Projektionswand.', en: 'Sebastian Klietsch holding a microphone in front of the projection screen.' },
  4: { de: 'Teilnehmende im Gespräch mit Sebastian Klietsch.', en: 'Attendees talking with Sebastian Klietsch.' },
  5: { de: 'Niklas Wölfl zeigt auf eine Folie neben dem Startpunkt57-Banner.', en: 'Niklas Wölfl points to a slide beside the Startpunkt57 banner.' },
  6: { de: 'Blick aus dem Publikum auf Niklas Wölfl und seine Präsentation.', en: 'View of Niklas Wölfl and his slides from the audience.' },
  7: { de: 'Teilnehmende verfolgen den Tech Talk von ihren Sitzplätzen aus.', en: 'Attendees seated in rows listening to the tech talk.' },
  8: { de: 'Drei Teilnehmer im Gespräch nach dem Vortrag.', en: 'Three attendees chatting after the talk.' },
  9: { de: 'Tobias Wilsmann blickt ins Publikum und gestikuliert beim Tech Talk in Siegen.', en: 'Tobias Wilsmann looks towards the audience and gestures during the tech talk in Siegen.' },
  10: { de: 'Mehrere Gäste in den vorderen Reihen melden sich während des Tech Talks.', en: 'Guests in the front rows raise their hands during the tech talk.' },
  11: { de: 'Zwei Teilnehmerinnen unterhalten sich nach dem Vortrag im Haus der Innovation.', en: 'Two attendees talk after the presentation at Haus der Innovation.' },
  12: { de: 'Tobias Wilsmann und zwei Mitglieder des TMP-Teams vor dem Banner von Tech Meets Problems.', en: 'Tobias Wilsmann and two TMP team members in front of the Tech Meets Problems banner.' },
  13: { de: 'Darshan Vaghani zwischen zwei Mitgliedern des TMP-Teams vor dem Community-Banner.', en: 'Darshan Vaghani with two TMP team members in front of the community banner.' },
  14: { de: 'Darshan Vaghani stellt Pagyz im Haus der Innovation vor.', en: 'Darshan Vaghani introduces Pagyz at Haus der Innovation.' },
  15: { de: 'Eine Teilnehmerin betrachtet die Lösungsideen an der Pinnwand.', en: 'A participant reviews ideas on the workshop board.' },
  16: { de: 'Ein Teilnehmer erläutert der Gruppe den Lösungsansatz seines Teams.', en: 'A participant explains his team’s approach to the group.' },
  17: { de: 'Ein Team diskutiert am Tisch vor offenen Laptops. Im Hintergrund arbeitet ein Teilnehmer an der Pinnwand.', en: 'A team discusses ideas around a table with open laptops while a participant works at the pinboard behind them.' },
};

type RecapImage = { alt: { de: string; en: string }; src: string; thumbnail?: string; cardSrc?: string; cardSrcSet?: string; width: number; height: number; objectPosition?: string };
const recapImage = (index: keyof typeof recapAlts, width = 2048, height = 1365, objectPosition = 'center 25%'): RecapImage => ({
  alt: recapAlts[index],
  src: `${import.meta.env.BASE_URL}assets/event-overview/${index}-1600.webp`,
  thumbnail: `${import.meta.env.BASE_URL}assets/event-overview/${index}-480.webp`,
  cardSrc: `${import.meta.env.BASE_URL}assets/event-overview/${index === 2 ? '2-card-960' : `${index}-960`}.webp`,
  cardSrcSet: index === 2 ? undefined : `${import.meta.env.BASE_URL}assets/event-overview/${index}-480.webp 480w, ${import.meta.env.BASE_URL}assets/event-overview/${index}-960.webp 960w, ${import.meta.env.BASE_URL}assets/event-overview/${index}-1600.webp 1600w`,
  width, height, objectPosition,
});
const existingRecapImages = [
  { image: EVENT_MEDIA.roomAlternative, de: 'Teams arbeiten an mehreren Tischen im Veranstaltungsraum.', en: 'Teams working around tables in the event space.' },
  { image: EVENT_MEDIA.builderDiscussion, de: 'Ein Team bespricht seinen Entwurf am Laptop.', en: 'A team discussing their design around a laptop.' },
  { image: EVENT_MEDIA.codeCloseup, de: 'Code auf dem Laptop eines Teilnehmers.', en: 'Code on a participant’s laptop.' },
  { image: EVENT_MEDIA.presenterProjector, de: 'Ein Teilnehmer zeigt auf die projizierte Präsentation.', en: 'A participant pointing at a projected slide.' },
  { image: EVENT_MEDIA.demo, de: 'Ein Teilnehmer stellt die Ergebnisse seines Teams am Board vor.', en: 'A participant presents his team’s work at the board.' },
].map(({ image, de, en }) => ({
  alt: { de, en },
  objectPosition: image === EVENT_MEDIA.builderDiscussion ? 'center top' : 'center',
  src: image.large ?? image.src,
  thumbnail: image.thumbnail,
  cardSrc: image.width < image.height ? image.large : image.medium,
  cardSrcSet: image.width < image.height ? undefined : `${image.medium} 768w, ${image.large} 1280w`,
  width: image.width,
  height: image.height,
}));

export type SiteEvent = {
  slug: string;
  status: EventStatus;
  titleDe: string;
  titleEn: string;
  subtitleDe: string;
  subtitleEn: string;
  date: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  address?: string;
  speaker?: string;
  company?: { name: string; url: string };
  eventTypeDe?: string;
  eventTypeEn?: string;
  language: string;
  capacity?: number;
  image: string;
  registrationStatus: RegistrationStatus;
  registrationUrl?: string;
  registrationNoteDe?: string;
  registrationNoteEn?: string;
  registrationCtaDe?: string;
  registrationCtaEn?: string;
  recapUrl?: string;
  recap?: { images: RecapImage[]; aftermovie: string; titleDe?: string; titleEn?: string; summaryDe: string; summaryEn: string };
  descriptionDe: string;
  descriptionEn: string;
};

const datasecImages = ([9, 10, 11, 12] as const).map((id) => recapImage(id, 1600, 1067));

// The text-free photo areas in the Pagyz carousel are 1080 pixels wide.
const pagyzImages: RecapImage[] = ([17, 13, 14, 15, 16] as const).map((id) => {
  if (id === 17) return recapImage(id, 1600, 1067, 'center');
  const base = `${import.meta.env.BASE_URL}assets/event-overview/${id}`;
  return {
    alt: recapAlts[id],
    src: `${base}-1080.webp`,
    cardSrc: `${base}-480.webp`,
    cardSrcSet: `${base}-480.webp 480w, ${base}-1080.webp 1080w`,
    width: 1080, height: 674,
  };
});

export const EVENTS: SiteEvent[] = [
  {
    slug: 'tech-talks-datasec-2026',
    status: 'past',
    titleDe: 'The Silicon Valley Mindset', titleEn: 'The Silicon Valley Mindset',
    subtitleDe: 'Tech Talk #3 × DATASEC', subtitleEn: 'Tech Talk #3 × DATASEC',
    date: '2026-12-03', startTime: '17:00', endTime: '19:00',
    location: 'Haus der Innovation / Startpunkt57',
    address: 'Sandstraße 26, 57072 Siegen',
    speaker: 'Tobias Wilsmann',
    company: { name: 'DATASEC', url: 'https://datasec.de/' },
    eventTypeDe: 'Tech Talk · auf Englisch', eventTypeEn: 'Tech Talk · in English', language: 'EN',
    image: datasecImages[0].src,
    registrationStatus: 'closed',
    descriptionDe: 'Tobias Wilsmann sprach im Haus der Innovation in Siegen über seine Erfahrungen im Silicon Valley und den Wandel der Softwareentwicklung.',
    descriptionEn: 'At Haus der Innovation in Siegen, Tobias Wilsmann shared what he learned in Silicon Valley and how software development is changing.',
    recap: {
      images: datasecImages,
      aftermovie: 'https://lnkd.in/p/e5S9JWa4',
      summaryDe: 'Was macht ein gutes Softwareteam aus? In Siegen erzählte Tobias Wilsmann, was er aus dem Silicon Valley mitgenommen hat.',
      summaryEn: 'What makes a software team work well? In Siegen, Tobias Wilsmann shared lessons from his time in Silicon Valley.',
    },
  },
  {
    slug: 'pizza-and-prototypes-2026',
    recap: { images: [existingRecapImages[0], recapImage(1), ...existingRecapImages.slice(1)], aftermovie: SITE.aftermovie.url, summaryDe: 'Kleine Teams entwickelten Ideen zu einer echten Herausforderung.', summaryEn: 'Small teams developed ideas around a real challenge.' },
    status: 'past',
    titleDe: 'Pizza & Prototypes',
    titleEn: 'Pizza & Prototypes',
    subtitleDe: 'Erster Pilot von Tech Meets Problems',
    subtitleEn: 'The first Tech Meets Problems pilot',
    date: '2026-06-26',
    startTime: '18:00',
    endTime: '21:00',
    location: 'Startpunkt57 / Haus der Innovation',
    address: 'Sandstraße 26, 57072 Siegen',
    language: 'DE / EN',
    capacity: 30,
    image: ASSETS.event.roomAlternative,
    registrationStatus: 'closed',
    descriptionDe:
      'Builder, technische Studierende und junge Talente arbeiteten in kleinen Teams an einem realen, anonymisierten Problemraum.',
    descriptionEn:
      'Builders, technical students and young talent worked in small teams on a real, anonymized problem space.',
  },
  {
    slug: 'ai-in-software-development-2026',
    recap: { images: [recapImage(2, 1365, 2048), recapImage(3), recapImage(4)], aftermovie: 'https://de.linkedin.com/posts/niklas-bruene_techmeetsproblems-openinnovation-techtalents-activity-7501519713097699328-ibGa', titleDe: 'AI in Software Development – From Euphoria to Reality', titleEn: 'AI in Software Development – From Euphoria to Reality', summaryDe: 'Ein Vortrag und Austausch über KI in der Softwareentwicklung.', summaryEn: 'A talk and discussion about AI in software development.' },
    status: 'past',
    titleDe: 'AI in Software Development',
    titleEn: 'AI in Software Development',
    subtitleDe: 'From Euphoria to Reality',
    subtitleEn: 'From Euphoria to Reality',
    date: '2026-08-06',
    startTime: '18:00',
    endTime: '20:00',
    location: 'Startpunkt57 / Haus der Innovation',
    address: 'Sandstraße 26, 57072 Siegen',
    speaker: 'Sebastian Klietsch',
    company: { name: 'Ingenieurgemeinschaft Klietsch GmbH', url: SITE.network.klietsch },
    eventTypeDe: 'Vortrag & Austausch',
    eventTypeEn: 'Talk & discussion',
    language: 'DE / EN',
    image: ASSETS.event.roomAlternative,
    registrationStatus: 'closed',
    descriptionDe: 'Vortrag und anschließender Austausch über den Einsatz von KI in der Softwareentwicklung.',
    descriptionEn: 'A talk followed by discussion about the use of AI in software development.',
  },
  {
    slug: 'tech-talks-niklas-woelfl-automatiq-2026',
    recap: { images: [recapImage(5), recapImage(6), recapImage(7), recapImage(8)], aftermovie: 'https://lnkd.in/p/gauSjxYU', summaryDe: 'Einblicke in den Aufbau eines KI-Startups und industrielle KI-Anwendungen.', summaryEn: 'Insights into building an AI startup and industrial AI applications.' },
    status: 'past',
    titleDe: 'Tech Talks by TMP: Niklas Wölfl × AutomatIQ Synergies',
    titleEn: 'Tech Talks by TMP: Niklas Wölfl × AutomatIQ Synergies',
    subtitleDe: 'Eintritt frei · Vortrag auf Englisch',
    subtitleEn: 'Free admission · Talk in English',
    date: '2026-10-29',
    startTime: '18:00',
    location: 'Startpunkt57 / Haus der Innovation',
    address: 'Sandstraße 26, 57072 Siegen, Germany',
    speaker: 'Niklas Wölfl',
    company: { name: 'AutomatIQ Synergies GmbH', url: SITE.network.automatiqSynergies },
    eventTypeDe: 'Vortrag & offene Fragerunde',
    eventTypeEn: 'Talk & open Q&A',
    language: 'EN',
    image: ASSETS.event.roomAlternative,
    registrationStatus: 'closed',
    descriptionDe:
      'Einblicke in den Aufbau eines KI-Startups, den Einsatz von KI in industriellen Workflows und Entrepreneurship. Dazu gibt es eine offene Fragerunde. Im Anschluss ist Zeit für kostenlose Getränke und lockeren Austausch.',
    descriptionEn:
      'Insights into building an AI startup, real-world applications of AI in industrial workflows and entrepreneurship, followed by an open Q&A. Free drinks and informal conversations afterward.',
  },
  {
    slug: 'pizza-and-prototypes-pagyz-2026',
    status: 'past',
    titleDe: 'Pizza & Prototypes × Pagyz',
    titleEn: 'Pizza & Prototypes × Pagyz',
    subtitleDe: 'KI für die wissenschaftliche Literaturrecherche',
    subtitleEn: 'AI for academic literature searches',
    speaker: 'Darshan Vaghani',
    date: '2026-11-18',
    startTime: '17:30',
    endTime: '20:30',
    location: 'Startpunkt57 / Haus der Innovation',
    address: 'Sandstraße 26, 57072 Siegen, Germany',
    eventTypeDe: 'Workshop · Pizza & Getränke inklusive',
    eventTypeEn: 'Workshop · Free pizza & drinks',
    language: 'EN',
    capacity: 30,
    image: pagyzImages[0].src,
    registrationStatus: 'closed',
    descriptionDe: 'Beim zweiten Pizza & Prototypes in Siegen stellte Darshan Vaghani die Rechercheplattform Pagyz vor. Anschließend diskutierten die Teams ihre Prototypen mit ihm.',
    descriptionEn: 'At the second Pizza & Prototypes in Siegen, Darshan Vaghani introduced the research platform Pagyz. The teams then discussed their prototypes with him.',
    recap: {
      images: pagyzImages,
      aftermovie: 'https://www.linkedin.com/feed/update/urn:li:activity:7535061469223337984/',
      summaryDe: 'Die Teams entwickelten Prototypen für die Literaturrecherche mit KI. Eine Idee war, passende Studien aus anderen Fachgebieten zu finden.',
      summaryEn: 'Teams built prototypes for AI-assisted literature searches. One idea was to help researchers find relevant studies in other fields.',
    },
  },
];

const byDateAscending = (a: SiteEvent, b: SiteEvent) => a.date.localeCompare(b.date);

// Event dates refer to local calendar days in Siegen.
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());

export const UPCOMING_EVENTS = EVENTS
  .filter((event) => event.status === 'upcoming' && event.date >= today)
  .sort(byDateAscending);

export const PAST_EVENTS = EVENTS
  .filter((event) => event.status === 'past')
  .sort((a, b) => byDateAscending(b, a));
