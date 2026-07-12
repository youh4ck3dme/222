export interface Service {
  id: string;
  title: string;
  description: string;
  excerpt: string;
  priceFrom: string;
  image: string;
  imageAlt: string;
  features: string[];
  blogSlug?: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const servicesHeroImage = unsplash('photo-1558618666-fcd25c85cd64');
export const servicesHeroAlt = 'Profesionálne sťahovacie služby v Bratislave';

export const services: Service[] = [
  {
    id: 'byty',
    title: 'Sťahovanie bytov v Bratislave',
    description:
      'Kompletné sťahovanie 1–4 izbových bytov v Bratislave — Staré Mesto, Ružinov, Petržalka, Karlova Ves aj okolie. Dodávka, sťahováci, poistenie.',
    excerpt: 'Byty všetkých veľkostí. Znalosť parkovania v centre a panelákoch.',
    priceFrom: 'od 120 €',
    image: unsplash('photo-1570129477492-45c003edd2be'),
    imageAlt: 'Sťahovanie bytu v Bratislave s krabicami a nábytkom',
    features: ['1–4 izbové byty', 'Parkovacie povolenia v centre', 'Demontáž nábytku', 'Výťah alebo ručné nosenie'],
    blogSlug: 'cenik-stahovanie-bytov'
  },
  {
    id: 'kancelarie',
    title: 'Firemné a kancelárske sťahovanie',
    description:
      'Sťahovanie kancelárií v Bratislave cez víkend bez prestojov. IT vybavenie, archívy, inventarizácia a koordinácia s budovou.',
    excerpt: 'Víkendové presuny firiem. IT bezpečnosť a NDA na požiadanie.',
    priceFrom: 'od 400 €',
    image: unsplash('photo-1497366216548-37526070297c'),
    imageAlt: 'Sťahovanie kancelárie v business centre Bratislava',
    features: ['Víkendové sťahovanie', 'Označenie IT káblov', 'Inventár s QR kódmi', 'Sky Park, Eurovea, Mlynské nivy'],
    blogSlug: 'stahovanie-kancelarii'
  },
  {
    id: 'balenie',
    title: 'Balenie a vybalenie',
    description:
      'Profesionálne balenie nábytku, krehkých predmetov a elektroniky pred sťahovaním v Bratislave. Eko materiály aj prenájom krabíc.',
    excerpt: 'Krabice, fólia, výplň. Eko balenie na požiadanie.',
    priceFrom: 'od 25 € / hod.',
    image: unsplash('photo-1484154218962-a197022b5858'),
    imageAlt: 'Profesionálne balenie vecí pred sťahovaním',
    features: ['Krehké predmety', 'Eko baliaci materiál', 'Prenájom krabíc', 'Vybalenie v novom byte'],
    blogSlug: 'balenie-krehkych-veci'
  },
  {
    id: 'klavir',
    title: 'Sťahovanie klavírov a ťažkých bremien',
    description:
      'Špecializované sťahovanie pianín, grand pianí, trezorov a nadrozmerného nábytku. Žeriav alebo okienny zdvih v Starom Meste.',
    excerpt: 'Pianíno, trezor, ťažké stroje. Tím 3–4 špecialistov.',
    priceFrom: 'od 150 €',
    image: unsplash('photo-1513584684374-8bab748fbf90'),
    imageAlt: 'Sťahovanie klavíra v Bratislave',
    features: ['Pianíno a grand piano', 'Okienny žeriav od 200 €', 'Trezory a safy', 'Demontáž nôh grand piana'],
    blogSlug: 'stahovanie-klavir'
  },
  {
    id: 'sklad',
    title: 'Skladovanie a logistika',
    description:
      'Krátkodobé skladovanie nábytku v Bratislave pri medzistave medzi bytmi. Fulfillment pre e-shopy a firemné zásoby.',
    excerpt: 'Sklad medzi dvoma bytmi. Suchý, strážený priestor.',
    priceFrom: 'od 8 € / m³ / mes.',
    image: unsplash('photo-1600210492486-724fe5c67fb0'),
    imageAlt: 'Skladovanie nábytku pri sťahovaní v Bratislave',
    features: ['Krátkodobý sklad 2–8 týždňov', 'Inventarizácia', 'Kombinácia so sťahovaním', 'Fulfillment pre e-shopy'],
    blogSlug: 'stahovanie-skladovanie'
  },
  {
    id: 'medzinarodne',
    title: 'Medzinárodné sťahovanie',
    description:
      'Sťahovanie z Bratislavy do Viedne, Prahy, Budapešti a celej EÚ. Colné formality, inventár v SK a EN, jednodňové presuny.',
    excerpt: 'Bratislava – Viedeň od 350 €. Dokumenty a colné vyhlásenie.',
    priceFrom: 'od 350 €',
    image: unsplash('photo-1558618666-fcd25c85cd64'),
    imageAlt: 'Medzinárodné sťahovanie z Bratislavy',
    features: ['Bratislava – Viedeň', 'Colné vyhlásenie', 'Inventár v 2 jazykoch', 'Relocation pre expatov'],
    blogSlug: 'stahovanie-medzi-mestami'
  }
];

export const serviceAreas = [
  'Bratislava I — Staré Mesto',
  'Bratislava II — Ružinov',
  'Bratislava III — Nové Mesto',
  'Bratislava IV — Karlova Ves',
  'Bratislava V — Petržalka',
  'Rača · Vajnory · Jarovce',
  'Senec · Pezinok · Stupava'
];
