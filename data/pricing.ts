export interface PricingPackage {
  id: string;
  title: string;
  subtitle: string;
  priceFrom: number;
  priceLabel: string;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface PricingAddon {
  name: string;
  price: string;
  description: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export const pricingHeroImage =
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80';

export const pricingHeroAlt = 'Kalkulácia ceny sťahovania bytu v Bratislave';

export const pricingPackages: PricingPackage[] = [
  {
    id: '1iz',
    title: '1-izbový byt',
    subtitle: 'Garsonka, štúdio, malý byt',
    priceFrom: 120,
    priceLabel: 'od 120 €',
    duration: '2–3 hodiny',
    features: ['2 sťahováci + dodávka', 'Základné poistenie do 5 000 €', 'Fólia na matrace a čalúnenie', 'Bratislava I–V bez príplatku']
  },
  {
    id: '2iz',
    title: '2-izbový byt',
    subtitle: 'Najčastejšia objednávka v BA',
    priceFrom: 180,
    priceLabel: 'od 180 €',
    duration: '3–5 hodín',
    features: ['2–3 sťahováci podľa objemu', 'Demontáž štandardného nábytku', 'Parkovacie koordinácia v centre', 'Digitálny protokol o prevzatí'],
    popular: true
  },
  {
    id: '3iz',
    title: '3-izbový byt',
    subtitle: 'Rodinné byty, väčší objem',
    priceFrom: 250,
    priceLabel: 'od 250 €',
    duration: '4–6 hodín',
    features: ['3 sťahováci + väčšia dodávka', 'Ochrana podláh a výťahu', 'Krehké predmety zabalené zvlášť', 'Okolie BA do 20 km v cene']
  },
  {
    id: '4iz',
    title: '4-izbový byt / dom',
    subtitle: 'Veľké byty, rodinné domy',
    priceFrom: 320,
    priceLabel: 'od 320 €',
    duration: '5–8 hodín',
    features: ['Tím 3–4 osôb', 'Viac dodávok alebo kamión', 'Ťažké kusy (skrine, gauče)', 'Individuálny harmonogram dňa']
  }
];

export const hourlyRates = [
  {
    title: 'Štandardný tím',
    price: '45 €',
    unit: '/ hodina',
    description: '2 sťahováci + dodávka. Minimálna objednávka 2 hodiny. Ideálne pre menšie byty a kancelárie.'
  },
  {
    title: 'Rozšírený tím',
    price: '60 €',
    unit: '/ hodina',
    description: '3 sťahováci pre ťažší nábytok, klavíry alebo viacposchodové budovy bez výťahu.'
  }
];

export const pricingAddons: PricingAddon[] = [
  { name: 'Balenie a vybalenie', price: 'od 25 € / hod. / osoba', description: 'Krabice, fólia, výplň — profesionálne zabalíme celý byt.' },
  { name: 'Demontáž a montáž nábytku', price: 'od 30 €', description: 'Skrine, postele, kuchynské linky — rozoberieme a zmontujeme.' },
  { name: 'Sťahovanie klavíra', price: 'od 150 €', description: 'Pianíno, grand piano. Od 400 € pri žeriave alebo bez výťahu.' },
  { name: 'Okienny žeriav / zdvih', price: 'od 200 €', description: 'Nadrozmerný nábytok cez okno alebo balkón v Starom Meste.' },
  { name: 'Skladovanie nábytku', price: 'od 8 € / m³ / mes.', description: 'Krátkodobý sklad v Bratislave pri medzistave medzi bytmi.' },
  { name: 'Sťahovanie Bratislava – Viedeň', price: 'od 350 €', description: 'Cezhraničný presun vrátane inventára a colných formalít.' },
  { name: 'Študentský balíček', price: 'od 80 €', description: 'Internát, jedna izba, flexibilné večerné termíny.' },
  { name: 'Víkendový / nočný príplatok', price: '+15–25 %', description: 'Sobota +15 %, sviatok +25 %. Nočné sťahovanie po dohode.' }
];

export const includedInPrice = [
  'Základné poistenie nákladu do 5 000 €',
  'Ochranná fólia na matrace a čalúnený nábytok',
  'Fixácia nábytku v dodávke popruhmi',
  'Nákladné vozidlá vhodné pre paneláky aj domy',
  'Koordinácia parkovania v Bratislave I–V',
  'Digitálny protokol s fotodokumentáciou'
];

export const priceFactors = [
  {
    heading: 'Poschodie a výťah',
    text: 'Sťahovanie z 5. poschodia bez výťahu v Petržalke alebo Ružinove stojí viac ako presun z prízemia s výťahom. Vždy uvádzame poschodie vopred — žiadne prekvapenia na mieste.'
  },
  {
    heading: 'Vzdialenosť a doprava',
    text: 'Ceny v cenníku platia pre Bratislavu I–V a okolie do 20 km (Senec, Stupava, Pezinok). Ďalšie kilometre sa účtujú podľa sadzby 0,80 € / km.'
  },
  {
    heading: 'Sezóna a termín',
    text: 'Jún až august je špička — odporúčame rezerváciu 2–3 týždne vopred. Pracovný deň je lacnejší ako víkend. Presný termín vám potvrdíme do 60 minút po dopyte.'
  }
];

export const pricingFaq: PricingFaqItem[] = [
  {
    question: 'Sú ceny v cenníku konečné?',
    answer:
      'Uvedené sumy sú orientačné „od". Presnú cenu sťahovania v Bratislave vám potvrdíme po popise bytu, fotkách alebo bezplatnej obhliadke. Po obhliadke garantujeme cenu — bez skrytých poplatkov.'
  },
  {
    question: 'Čo je zahrnuté v základnej cene?',
    answer:
      'V cene je tím sťahovákov, dodávka, základné poistenie do 5 000 €, ochranná fólia a fixácia nábytku. Balenie, demontáž, žeriav a skladovanie sa účtujú ako doplnkové služby podľa cenníka.'
  },
  {
    question: 'Ako prebieha platba?',
    answer:
      'Záloha 20 % pri rezervácii termínu, zvyšok po dokončení sťahovania. Akceptujeme kartu, bankový prevod aj hotovosť. Firmám vystavíme faktúru s DPH.'
  },
  {
    question: 'Platí sa príplatok za víkend?',
    answer:
      'Áno, sťahovanie v sobotu má príplatok +15 %, v nedeľu a vo sviatok +25 %. V pracovný deň platíte základnú sadzbu z cenníka.'
  },
  {
    question: 'Môžem dostať zľavu?',
    answer:
      'Zľava 10 % pre študentov s ISIC. Kombinácia sťahovania a skladovania alebo opakovaná objednávka firmy — individuálna cenová ponuka. Zbaľte si sami menšie veci a ušetríte za balenie.'
  },
  {
    question: 'Ako rýchlo dostanem cenovú ponuku?',
    answer:
      'Na dopyt cez formulár, telefón alebo e-mail odpovedáme do 60 minút v pracovných dňoch. Pre urgentné sťahovanie v Bratislave volajte +421 900 123 456.'
  }
];
