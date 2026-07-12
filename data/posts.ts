export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  readingTime: number;
  sections: BlogPostSection[];
}

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const posts: BlogPost[] = [
  {
    slug: 'stahovanie-bratislava-tip-na-pripravu',
    title: 'Ako sa pripraviť na sťahovanie v Bratislave: Kompletný sprievodca 2024',
    description:
      'Praktický checklist na sťahovanie v Bratislave — od balenia krabíc po parkovanie v centre. Tipy od profesionálnych sťahovákov pre hladký presun.',
    excerpt: 'Kompletný checklist pre sťahovanie bytu alebo domu v Bratislave. Zistite, čo pripraviť 2 týždne pred sťahovaním.',
    date: '2024-02-01',
    keywords: ['sťahovanie bratislava', 'príprava na sťahovanie', 'checklist sťahovanie'],
    image: unsplash('photo-1600585154340-be6161a56a0c'),
    imageAlt: 'Pripravené krabice a nábytok pred sťahovaním bytu v Bratislave',
    readingTime: 6,
    sections: [
      {
        heading: '2 týždne pred sťahovaním v Bratislave',
        paragraphs: [
          'Začnite s triedením vecí a objednaním sťahovacej firmy v Bratislave. V centre mesta a v Starom Meste bývajú termíny obsadené rýchlejšie, preto rezervujte sťahovanie aspoň 14 dní vopred. Pripravte zoznam ťažkých predmetov — pianíno, trezor alebo veľká skriňa ovplyvnia cenu aj počet sťahovákov.',
          'Overte si parkovacie možnosti pri oboch adresách. V Bratislave často potrebujete dočasné parkovacie povolenie pre sťahovaciu dodávku, najmä v zónach A a B. Kontaktujte miestny úrad alebo správcu bytového domu vopred.'
        ]
      },
      {
        heading: 'Deň pred sťahovaním',
        paragraphs: [
          'Zabaľte osobné veci, dokumenty a krehké predmety. Označte krabice podľa miestnosti a priority — „kuchyňa – otvoriť ako prvé" ušetrí hodiny pri vybaľovaní. Pripravte „prežitie box" s nabíjačkami, liekmi, uterákmi a jedlom na prvý večer.',
          'Fotografujte zapojenie elektroniky pred odpojením. Pri sťahovaní bytov v panelákoch v Petržalke alebo Ružinove overte výťah a schodisko — nie každý nábytok sa zmestí do výťahu a môže byť potrebné demontovať skrine.'
        ]
      },
      {
        heading: 'Profesionálna pomoc pri sťahovaní',
        paragraphs: [
          'Ak chcete ušetriť čas a nervy, objednajte si kompletné sťahovanie vrátane balenia a montáže nábytku. Naša služba sťahovania v Bratislave pokrýva celé mesto aj okolie — od Lamača po Senec. Pozrite si náš cenník sťahovania alebo nás kontaktujte pre nezáväznú cenovú ponuku do 60 minút.'
        ]
      }
    ]
  },
  {
    slug: 'cenik-stahovanie-bytov',
    title: 'Koľko stojí sťahovanie bytu v Bratislave? Cenník a kalkulácia 2024',
    description:
      'Aktuálne ceny sťahovania bytov v Bratislave — 1-izbový, 2-izbový, 3-izbový a 4-izbový byt. Faktory ovplyvňujúce cenu a tipy, ako ušetriť.',
    excerpt: 'Koľko zaplatíte za sťahovanie 1–4 izbového bytu v Bratislave? Transparentný rozpis cien a skrytých poplatkov.',
    date: '2024-02-02',
    keywords: ['cenník sťahovania bratislava', 'sťahovanie bytu cena', 'koľko stojí sťahovanie'],
    image: unsplash('photo-1502672265066-eed3a600286e'),
    imageAlt: 'Obývacia izba bytu v Bratislave pripravená na sťahovanie',
    readingTime: 7,
    sections: [
      {
        heading: 'Orientačné ceny sťahovania bytov v Bratislave',
        paragraphs: [
          'Cena sťahovania bytu v Bratislave závisí od veľkosti bytu, poschodia, vzdialenosti a množstva nábytku. Orientačne: 1-izbový byt od 120 €, 2-izbový od 180 €, 3-izbový od 250 € a 4-izbový byt od 320 €. Presnú cenu určí obhliadka alebo detailný popis vašich vecí.',
          'K cenovej ponuke pripočítajte doplnkové služby — balenie, demontáž nábytku, vynášanie cez okno (pomocou žeriavu) alebo skladovanie. V historickom centre Bratislavy môže byť náročnejšie parkovanie a manipulácia s nábytkom na úzkych schodoch.'
        ]
      },
      {
        heading: 'Čo ovplyvňuje konečnú cenu sťahovania',
        paragraphs: [
          'Kľúčové faktory: počet poschodí bez výťahu, vzdialenosť medzi adresami, hmotnosť a objem nábytku, sezónnosť (jún–august je najdrahší) a požiadavka na víkendové sťahovanie. Sťahovanie z Bratislavy do okolia (Pezinok, Senec, Stupava) sa účtuje podľa kilometrov.',
          'Transparentný sťahovací partner vám vopred povie všetky poplatky. Vyhnite sa firmám, ktoré neuvádzajú cenu za hodinu, počet pracovníkov ani poistenie. Naša ponuka vždy obsahuje rozpis prác a garanciu ceny po obhliadke.'
        ]
      },
      {
        heading: 'Ako ušetriť pri sťahovaní bytu',
        paragraphs: [
          'Zbaľte si sami menšie veci, zrušte nepotrebný nábytok pred sťahovaním a zvoľte pracovný deň namiesto víkendu. Zľavy sú možné pri opakovaných sťahovaniach alebo kombinácii sťahovania a skladovania. Kompletný cenník nájdete na stránke cenník sťahovania Bratislava.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-kancelarii',
    title: 'Sťahovanie kancelárií v Bratislave bez prestojov: Profesionálny postup',
    description:
      'Plánovanie sťahovania kancelárie v Bratislave — IT vybavenie, archívy, víkendové presuny. Minimalizujte prestoje a chráňte citlivé dáta.',
    excerpt: 'Ako presunúť kanceláriu v Bratislave cez víkend bez výpadku prevádzky? Postup pre IT, nábytok a dokumenty.',
    date: '2024-02-03',
    keywords: ['sťahovanie kancelárie bratislava', 'firemné sťahovanie', 'relocation office'],
    image: unsplash('photo-1497366216548-37526070297c'),
    imageAlt: 'Moderná kancelária v Bratislave pripravená na presťahovanie',
    readingTime: 6,
    sections: [
      {
        heading: 'Príprava firemného sťahovania',
        paragraphs: [
          'Sťahovanie kancelárie v Bratislave plánujte minimálne 4–6 týždňov vopred. Vytvorte inventár pracovísk, serverov, archívov a recepcie. IT oddelenie by malo pripraviť zálohy, odpojiť servery a označiť káble. Víkendové sťahovanie je štandardom — pondelok ráno musí byť všetko funkčné.',
          'Bratislava je centrom mnohých shared office priestorov v Sky Parku, Eurovei a na Mlynských nivách. Overte výťahové limity a časové okná pre nakladanie — business centrá majú prísne pravidlá.'
        ]
      },
      {
        heading: 'Bezpečnosť dát a vybavenia',
        paragraphs: [
          'Dokumenty a disky prepravujte v uzamykateľných boxoch s evidenciou. Monitory a servery balíme do antistatických materiálov. Každá položka dostane QR štítok pre sledovanie v systéme — viete presne, kde je ktorý kus nábytku alebo IT zariadenie.',
          'Pre citlivé firmy ponúkame sťahovanie mimo pracovných hodín s NDA a poistením na plnú hodnotu vybavenia. Viac informácií o firemných službách nájdete v sekcii služby.'
        ]
      }
    ]
  },
  {
    slug: 'eko-balenie',
    title: 'Eko balenie pri sťahovaní v Bratislave: Udržateľné krabice a recyklácia',
    description:
      'Ekologické sťahovanie v Bratislave — prenájom krabíc, recyklovaný papier a zníženie odpadu. Tipy na zelené sťahovanie bez kompromisov v ochrane nábytku.',
    excerpt: 'Ako sťahovať ekologicky v Bratislave? Prenájom krabíc, recyklovateľné materiály a menej plastového odpadu.',
    date: '2024-02-04',
    keywords: ['eko sťahovanie bratislava', 'prenájom krabíc', 'udržateľné sťahovanie'],
    image: unsplash('photo-1541339907198-e08756dedf3f'),
    imageAlt: 'Recyklovateľné krabice a eko baliace materiály na sťahovanie',
    readingTime: 5,
    sections: [
      {
        heading: 'Prečo zvoliť eko sťahovanie',
        paragraphs: [
          'Klasické sťahovanie v Bratislave spotrebuje desiatky kartónových krabíc, ktoré po jednom použití končia na skládke. Prenájom plastových alebo vrávnateľných krabíc zníži odpad až o 80 %. Recyklovaný baliaci papier chráni nábytok rovnako dobre ako bublinková fólia.',
          'Eko balenie je ideálne pre firmy s CSR politikou aj pre domácnosti v Bratislave, ktoré chcú sťahovať zodpovedne. Naša služba ponúka kompletný baliaci materiál z recyklovateľných zdrojov.'
        ]
      },
      {
        heading: 'Praktické eko tipy pri balení',
        paragraphs: [
          'Použite uteráky, deky a oblečenie na obalenie krehkých predmetov namiesto plastu. Staré noviny a papier z kancelárie v Bratislave poslúžia ako výplň krabíc. Po sťahovaní krabice odovzdáme na recykláciu alebo ich odveziete späť pri prenájme.',
          'Pri objednávke sťahovania v Bratislave stačí uviesť „eko balenie" a pripravíme udržateľný baliaci set. Zistite viac v našom FAQ o materiáloch a postupoch.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-seniorov',
    title: 'Sťahovanie seniorov v Bratislave: Citlivý prístup a bezpečná preprava',
    description:
      'Špecializované sťahovanie pre seniorov v Bratislave — pomalé tempo, jasná komunikácia, pomoc s balením a vykladaním. Bezpečnosť na prvom mieste.',
    excerpt: 'Sťahovanie seniorov vyžaduje trpezlivosť a plán. Ako pomáhame starším klientom v Bratislave pri zmene bývania.',
    date: '2024-02-05',
    keywords: ['sťahovanie seniorov bratislava', 'presťahovanie dôchodcov', 'citlivé sťahovanie'],
    image: unsplash('photo-1600607687939-ce8a6c25118c'),
    imageAlt: 'Útulný byt pripravený pre seniorov po sťahovaní v Bratislave',
    readingTime: 5,
    sections: [
      {
        heading: 'Špecifické potreby seniorov pri sťahovaní',
        paragraphs: [
          'Sťahovanie seniorov v Bratislave často znamená presun z rodinného domu do menšieho bytu, do centra dôchodcov alebo bližšie k deťom. Dôležité je zachovať rutinu — sťahovanie plánujeme na dopoludnie, keď je klient najsviežejší.',
          'Naši sťahováci komunikujú pomaly a zrozumiteľne, vysvetľujú každý krok a nič nehádžu bez súhlasu. Osobné veci a lieky balíme samostatne a označujeme ich zreteľne.'
        ]
      },
      {
        heading: 'Bezpečnosť a podpora',
        paragraphs: [
          'Používame široké schodiskové madlá a rampy pre invalidný vozík. Nábytok rozoberieme vopred, aby sa minimalizovalo nosenie ťažkých bremien v byte. Po sťahovaní pomôžeme s rozložením postele a kľúčových kusov nábytku.',
          'Odporúčame, aby pri sťahovaní seniora v Bratislave bol prítomný člen rodiny alebo opatrovateľ. Kontaktujte nás pre individuálny plán sťahovania s ohľadom na zdravotný stav klienta.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-medzi-mestami',
    title: 'Sťahovanie Bratislava – Viedeň: Cezhraničný presun a colné formality',
    description:
      'Sťahovanie z Bratislavy do Viedne alebo Rakúska — colné predpisy, dokumenty, časový harmonogram. Profesionálna medzinárodná preprava nábytku.',
    excerpt: 'Plánujete sťahovanie z Bratislavy do Viedne? Všetko o colných formalitách, dokumentoch a cenách prepravy.',
    date: '2024-02-06',
    keywords: ['sťahovanie bratislava viedeň', 'sťahovanie do zahraničia', 'medzinárodné sťahovanie'],
    image: unsplash('photo-1469851683086-b6be5585179'),
    imageAlt: 'Cesta z Bratislavy do zahraničia — medzinárodné sťahovanie',
    readingTime: 7,
    sections: [
      {
        heading: 'Sťahovanie do Rakúska z Bratislavy',
        paragraphs: [
          'Bratislava a Viedeň sú od seba len 60 km — sťahovanie medzi týmito mestami je bežná služba. Pri presune trvalého bydliska do Rakúska potrebujete zoznam tovaru, doklad o pobyte a pri novom nábytku faktúry. My pripravíme inventár v slovenčine aj nemčine.',
          'Cena sťahovania Bratislava–Viedeň závisí od objemu nábytku a poschodia. Typický 2-izbový byt vyjde od 350 € vrátane dopravy a nakladania. Cezhraničné sťahovanie plánujeme na jeden deň.'
        ]
      },
      {
        heading: 'Colné predpisy a dokumenty',
        paragraphs: [
          'Pri presťahovaní trvalého bydliska do EÚ môžete dovážať osobné veci oslobodené od cla, ak preukážete predchádzajúci pobyt na Slovensku. Potrebujete: pas, nájomnú zmluvu v Rakúsku, colné vyhlásenie a podrobný inventár.',
          'Naša skúsenosť s medzinárodným sťahovaním z Bratislavy zahŕňa aj presuny do Česka, Maďarska a Nemecka. Pre cenovú ponuku na sťahovanie do zahraničia nás kontaktujte s dátumom a zoznamom vecí.'
        ]
      }
    ]
  },
  {
    slug: 'balenie-krehkych-veci',
    title: 'Balenie krehkých vecí pri sťahovaní: Porcelán, sklo a umenie v Bratislave',
    description:
      'Profesionálne balenie krehkých predmetov pri sťahovaní v Bratislave — porcelán, sklo, obrazy a antikvity. Materiály a techniky bez poškodenia.',
    excerpt: 'Ako bezpečne zabaliť porcelán, sklo a obrazy pri sťahovaní? Profesionálne techniky a materiály.',
    date: '2024-02-07',
    keywords: ['balenie krehkých vecí', 'sťahovanie porcelánu', 'balenie obrazov bratislava'],
    image: unsplash('photo-1607402450125-364c1f9cbb53'),
    imageAlt: 'Starostlivé balenie krehkého porcelánu pred sťahovaním',
    readingTime: 5,
    sections: [
      {
        heading: 'Materiály na balenie krehkých predmetov',
        paragraphs: [
          'Na balenie porcelánu a skla používame bublinkovú fóliu, papierovú výplň a pevné krabice s deliace priečky. Každý kus sa balí jednotlivo — nikdy dva tanieriky naraz. Obrazy a zrkadlá prepravujeme vo flat-pack debnách s rohovníkmi.',
          'Pri sťahovaní v Bratislave často narazíme na starožitnosti a rodinné poklady. V takých prípadoch odporúčame profesionálne balenie s poistením na deklarovanú hodnotu.'
        ]
      },
      {
        heading: 'Technika balenia krok za krokom',
        paragraphs: [
          'Poháre a vázy: výplň dovnútra, fólia okolo, krabica s označením „krehké – navrch". Tanieriky: stojaté v krabici s kartónom medzi každým kusom. Elektronika: antistatické obaly a originálne krabice, ak sú k dispozícii.',
          'Naši baliči v Bratislave majú skúsenosti s galériami a aukčnými domami. Pri objednávke uveďte počet krehkých položiek a my prinesieme dostatočný materiál. Viac tipov nájdete v našom blogu o príprave na sťahovanie.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-skladovanie',
    title: 'Sťahovanie a skladovanie v Bratislave: Krátkodobé sklady a logistika',
    description:
      'Kombinácia sťahovania a skladovania v Bratislave — čo uskladniť, ako dlho, koľko stojí. Riešenie medzistavu medzi dvoma bytmi.',
    excerpt: 'Potrebujete sklad medzi dvoma bytmi? Ako funguje sťahovanie so skladovaním v Bratislave a koľko to stojí.',
    date: '2024-02-08',
    keywords: ['skladovanie bratislava', 'sťahovanie so skladom', 'krátkodobý sklad'],
    image: unsplash('photo-1586528116493-48b80e1f2924'),
    imageAlt: 'Skladový priestor na dočasné uskladnenie nábytku v Bratislave',
    readingTime: 5,
    sections: [
      {
        heading: 'Kedy potrebujete sklad pri sťahovaní',
        paragraphs: [
          'Medzistav medzi odovzdaním starého a prevzatím nového bytu je v Bratislave častý problém. Krátkodobé skladovanie nábytku na 2–8 týždňov vyrieši časovú medzeru bez dvojitého sťahovania. Uskladníme kompletný byt alebo len vybrané kusy.',
          'Skladovanie sa oplatí aj pri rekonštrukcii — nábytok odvezeme, uskladníme a po dokončení prác ho vrátime a rozmestníme.'
        ]
      },
      {
        heading: 'Ako skladovanie funguje',
        paragraphs: [
          'Nábytok zabalíme, inventarizujeme a uložíme v suchom, stráženom sklade v Bratislave alebo okolí. Máte prístup k svojim veciam po dohode. Cena skladovania sa účtuje za m³ mesačne — typický 2-izbový byt zaberie 15–20 m³.',
          'Kombinovaná služba sťahovanie + skladovanie je výhodnejšia ako dve samostatné objednávky. Požiadajte o ponuku cez kontaktný formulár s uvedením dátumov a objemu.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-za-dazda',
    title: 'Sťahovanie za dažďa a v zime v Bratislave: Bezpečnostné pravidlá',
    description:
      'Sťahovanie v nepriaznivom počasí v Bratislave — ochrana nábytku pred dažďom a snehom, bezpečnosť sťahovákov na klzkom teréne.',
    excerpt: 'Dážď alebo sneh v deň sťahovania? Ako chránime nábytok a zabezpečíme bezpečnosť v zlom počasí.',
    date: '2024-02-09',
    keywords: ['sťahovanie počasie', 'sťahovanie zima bratislava', 'sťahovanie za dažďa'],
    image: unsplash('photo-1428908728789-d2d25ccad1cc'),
    imageAlt: 'Sťahovanie v daždivom počasí s ochranou nábytku',
    readingTime: 4,
    sections: [
      {
        heading: 'Ochrana nábytku pred vlhkosťou',
        paragraphs: [
          'Pri sťahovaní v Bratislave za dažďa používame nepremokavé plachty a stretch fóliu na matrace a čalúnený nábytok. Krabice prenášame pod prístreškom a do dodávky ich ukladáme suché. Drevený nábytok balíme do extra vrstiev proti vlhkosti.',
          'V zimných mesiacoch (november–marec) počítame s kratším denným svetlom a klzkými schodmi. Používame protišmykové podložky a spomaľujeme tempo — bezpečnosť je priorita.'
        ]
      },
      {
        heading: 'Plán B pre zlé počasie',
        paragraphs: [
          'Sledujeme predpoveď 48 hodín vopred. Ak hrozí výdatný sneh alebo búrka, ponúkneme presun termínu bez poplatku. V panelákoch v Bratislave zabezpečíme ochranu spoločných priestorov — podložky v chodbách a výťahu.',
          'Pri objednávke sťahovania v zime odporúčame rezervovať záložný termín. Viac praktických rád nájdete v našom FAQ o sťahovaní.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-klavir',
    title: 'Sťahovanie klavíra v Bratislave: Špecializovaná technika a ceny',
    description:
      'Profesionálne sťahovanie klavírov a ťažkých strojov v Bratislave — pianino, grand piano, trezory. Výťah, žeriav alebo ručné nosenie.',
    excerpt: 'Klavír váži 200–300 kg. Ako bezpečne sťahujeme pianína a grand pianá v Bratislave a koľko to stojí.',
    date: '2024-02-10',
    keywords: ['sťahovanie klavíra bratislava', 'presun pianína', 'ťažké predmety sťahovanie'],
    image: unsplash('photo-1520523839897-bd0b306f6d3a'),
    imageAlt: 'Klavír pripravený na profesionálne sťahovanie v Bratislave',
    readingTime: 5,
    sections: [
      {
        heading: 'Špecifiká sťahovania klavíra',
        paragraphs: [
          'Klavír je jeden z najťažších predmetov v byte — pianíno 200–280 kg, grand piano aj viac. V Bratislave bežne sťahujeme klavíry zo škôl, koncertných sálí aj bytov v centre. Vždy nasadzujeme min. 3–4 špecialistov a profesionálne popruhy.',
          'Pred sťahovaním zmeriame klavír, dvere, chodby a výťah. Ak sa klavír nezmestí, použijeme okienny žeriav alebo balkónový žeriav — v Starom Meste je to bežná situácia.'
        ]
      },
      {
        heading: 'Cena a príprava',
        paragraphs: [
          'Sťahovanie pianína v Bratislave stojí od 150 € (prízemie, výťah) po 400+ € pri žeriave a viacerých poschodiach bez výťahu. Klavír treba pred presunom zabezpečiť — zatvoriť veko a pedále, pri grand piane demontovať nohy.',
          'Objednajte si obhliadku pre presnú cenu. Okrem klavírov sťahujeme aj trezory, stroje a safy. Detaily v sekcii služby — špecializované sťahovanie.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-studentov',
    title: 'Študentské sťahovanie v Bratislave: Rýchle a lacné riešenia',
    description:
      'Sťahovanie pre študentov v Bratislave — internáty Mlynská dolina, Rača, Ružinov. Malé balíčky, flexibilné termíny a študentské zľavy.',
    excerpt: 'Sťahujete sa z internátu alebo privátu v Bratislave? Rýchle a cenovo dostupné študentské sťahovanie.',
    date: '2024-02-11',
    keywords: ['študentské sťahovanie bratislava', 'sťahovanie internát', 'lacné sťahovanie'],
    image: unsplash('photo-1523050854058-8df90110c9f1'),
    imageAlt: 'Študenti pri sťahovaní z internátu v Bratislave',
    readingTime: 4,
    sections: [
      {
        heading: 'Sťahovanie z internátov a privátov',
        paragraphs: [
          'Bratislava má tisíce študentov — sťahovanie medzi internátmi, z Mlynskej doliny do Ružinova alebo do súkromného podnájmu je každoročný ruch. Ponúkame malé dodávky pre jednu izbu a balíček „študent" od 80 €.',
          'Flexibilné termíny v septembri a júni — vieme sťahovať aj po 18:00, keď končia skúšky. Stačí pár krabíc a bicykel? Žiadny problém.'
        ]
      },
      {
        heading: 'Tipy pre študentov',
        paragraphs: [
          'Zbaľte knihy do menších krabíc — veľké sú príliš ťažké. Označte spolubydliacich a rozdeľte spoločný nábytok vopred. Študentská zľava 10 % platí po preukázaní ISIC alebo potvrdenia o štúdiu.',
          'Rezervujte sťahovanie v Bratislave online — odpoveď do hodiny. Zdieľané sťahovanie s kamarátmi z jednej adresy ušetrí ešte viac.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-do-domu',
    title: 'Sťahovanie z bytu do rodinného domu v Bratislave a okolí',
    description:
      'Presťahovanie z bytu do domu v Bratislave — väčší objem, záhrada, garáž. Plánovanie, doprava a usporiadanie nábytku v novom dome.',
    excerpt: 'Sťahujete sa z bytu do rodinného domu? Na čo si dať pozor pri väčšom objeme a ako ušetriť čas.',
    date: '2024-02-12',
    keywords: ['sťahovanie do domu bratislava', 'sťahovanie rodinný dom', 'presťahovanie zo bytu'],
    image: unsplash('photo-1600596542815-ffad4c1539a9'),
    imageAlt: 'Rodinný dom v okolí Bratislavy po sťahovaní',
    readingTime: 5,
    sections: [
      {
        heading: 'Väčší objem, iná logistika',
        paragraphs: [
          'Sťahovanie z bytu do rodinného domu v Bratislave a okolí (Rača, Vajnory, Jarovce) znamená často viac nábytku a nové miestnosti — záhradný nábytok, náradie, garáž. Plánujeme viac dodávok alebo jeden veľký kamión.',
          'V dome je viac schodov medzi poschodiami — nábytok rozoberieme a znovu zmontujeme. Zároveň máte viac priestoru na uskladnenie krabíc pred vybalením.'
        ]
      },
      {
        heading: 'Praktické rady',
        paragraphs: [
          'Zmerajte nové miestnosti a porovnajte s nábytkom — čo sa nezmestí, predajte alebo darujte pred sťahovaním. Garáž a pivnica dostanú vlastné označenie krabíc. Záhradný nábytok sťahujeme v suchom počasí.',
          'Pre sťahovanie do domu v okolí Bratislavy odporúčame obhliadku. Cena závisí od vzdialenosti a objemu — pozrite cenník alebo požiadajte o kalkuláciu.'
        ]
      }
    ]
  },
  {
    slug: 'kontrola-poistenia',
    title: 'Poistenie pri sťahovaní v Bratislave: Čo kryje a prečo sa oplatí',
    description:
      'Poistenie nábytku pri sťahovaní v Bratislave — limity, franšíza, kedy podať reklamáciu. Rozdiel medzi základným a plným poistením.',
    excerpt: 'Je váš nábytok pri sťahovaní poistený? Vysvetľujeme poistné limity a ako sa chrániť pred škodou.',
    date: '2024-02-13',
    keywords: ['poistenie sťahovania', 'poistenie nábytku bratislava', 'zodpovednosť sťahovákov'],
    image: unsplash('photo-1450101499163-c8848c66ca85'),
    imageAlt: 'Dokumenty a zmluva o poistení pri sťahovaní',
    readingTime: 5,
    sections: [
      {
        heading: 'Základné vs. plné poistenie',
        paragraphs: [
          'Každá seriózna sťahovacia firma v Bratislave ponúka zodpovednosť za škodu. Základné poistenie kryje bežné poškodenie do limitu (napr. 5 000 €). Plné poistenie na deklarovanú hodnotu je vhodné pri drahom nábytku, umení a elektronike.',
          'Pred podpisom zmluvy si overte poistné podmienky — čo je vylúčené (napr. škody spôsobené klientom pri nesprávnom balení). Naša firma má PZP aj poistenie nákladu počas prepravy.'
        ]
      },
      {
        heading: 'Ako postupovať pri škode',
        paragraphs: [
          'Pri preberaní nábytku skontrolujte viditeľné poškodenia a zapíšte ich do protokolu. Fotodokumentácia pred a po sťahovaní je štandardom. Reklamáciu uplatnite do 48 hodín s fotkami a popisom.',
          'Pri sťahovaní v Bratislave s hodnotným inventárom odporúčame plné poistenie — stojí zlomok ceny sťahovania a pokryje aj krehké predmety. Viac v FAQ o poistení a reklamáciách.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-do-skladov',
    title: 'Logistika a skladové služby pre e-shopy v Bratislave',
    description:
      'Fulfillment a skladová logistika v Bratislave — prevzatie tovaru, skladovanie, expedícia. Riešenie pre e-shopy a malé firmy.',
    excerpt: 'Potrebujete sklad a expedíciu pre e-shop v Bratislave? Fulfillment služby od prevzatia po doručenie.',
    date: '2024-02-14',
    keywords: ['fulfillment bratislava', 'sklad e-shop', 'logistika bratislava'],
    image: unsplash('photo-1553413077-190aee5ab193'),
    imageAlt: 'Skladové regály s tovarom pre e-shop v Bratislave',
    readingTime: 5,
    sections: [
      {
        heading: 'Fulfillment pre e-shopy',
        paragraphs: [
          'Bratislava je logistickým uzlom — e-shopy potrebujú sklad blízko zákazníkov. Ponúkame prevzatie tovaru, skladovanie, kompletizáciu objednávok a odvoz na poštu alebo kuriéra. Ideálne pre firmy bez vlastného skladu.',
          'Sťahovanie a skladovanie sa tu prelína — pri presune firmy môžeme tovar dočasne uskladniť a postupne expedovať. Regálový systém s barcodami zabezpečí prehľad.'
        ]
      },
      {
        heading: 'Výhody lokálneho skladu v Bratislave',
        paragraphs: [
          'Rýchlejšie doručenie v Bratislave a západnom Slovensku, nižšie náklady na dopravu a osobný kontakt. Cena za m² alebo za expedovanú objednávku — podľa dohody.',
          'Kontaktujte nás pre B2B spoluprácu. Kombinujeme sťahovanie kancelárie s nastavením skladu — jeden partner pre celú logistiku.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-expats',
    title: 'Sťahovanie expatov do Bratislavy: Relocation služby a lokálne tipy',
    description:
      'Presťahovanie do Bratislavy pre cudzincov a expatov — jazyková podpora, orientácia v meste, sťahovanie bytu a registrácia. Kompletný relocation balík.',
    excerpt: 'Sťahujete sa do Bratislavy zo zahraničia? Relocation služby, tipy na štvrte a praktická pomoc pre expatov.',
    date: '2024-02-15',
    keywords: ['relocation bratislava', 'sťahovanie expatov', 'presťahovanie do bratislavy'],
    image: unsplash('photo-1568605114967-a06134f29622'),
    imageAlt: 'Pohľad na Bratislavu — sťahovanie a relocation pre expatov',
    readingTime: 6,
    sections: [
      {
        heading: 'Relocation do Bratislavy',
        paragraphs: [
          'Bratislava láka expatov z IT sektora, automobilky aj diplomacie. Sťahovanie expatov zahŕňa prepravu nábytku, pomoc s nájomnou zmluvou, orientáciu v štvrťach (Staré Mesto, Eurovea, Petržalka) a komunikáciu v angličtine.',
          'Ponúkame welcome balík — prevzatie na letisku, dočasné ubytovanie, sťahovanie do nájomného bytu a prepojenie na služby (internet, banka). Všetko v jednom kontakte.'
        ]
      },
      {
        heading: 'Praktické tipy pre nových rezidentov',
        paragraphs: [
          'Overte si vízovú povinnosť a registráciu pobytu na úrade v Bratislave. Nájomné byty bývajú zariadené — zvážte, či potrebujete celý nábytok zo zahraničia alebo len osobné veci. Cezhraničné sťahovanie do Bratislavy z EÚ je administratívne jednoduchšie.',
          'Kontaktujte nás v angličtine pre cenovú ponuku relocation balíka. Pomôžeme aj s demontážou a montážou nábytku v novom byte.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-s-omalovankou',
    title: 'Sťahovanie s deťmi v Bratislave: Ako zapojiť rodinu a znížiť stres',
    description:
      'Sťahovanie s deťmi v Bratislave — hry, omalovánky, rozdelenie úloh. Tipy pre rodičov na hladký presun bez plaču a chaosu.',
    excerpt: 'Sťahujete sa s deťmi? Praktické tipy, hry a plán, ako urobiť sťahovanie v Bratislave zábavou pre celú rodinu.',
    date: '2024-02-16',
    keywords: ['sťahovanie s deťmi', 'sťahovanie rodina bratislava', 'presťahovanie s rodinou'],
    image: unsplash('photo-1511894834560-91a613246c69'),
    imageAlt: 'Rodina s deťmi pri sťahovaní do nového domu v Bratislave',
    readingTime: 4,
    sections: [
      {
        heading: 'Príprava detí na sťahovanie',
        paragraphs: [
          'Deti vnímajú sťahovanie v Bratislave ako stratu istoty — vysvetlite im nový domov, ukážte fotky izby a nechajte ich vybrať farbu stien. Zapojte ich do balenia hračiek a označovania krabíc vlastnými nálepkami.',
          'V deň sťahovania nechajte deti u príbuzných alebo priateľov — ak to nie je možné, pripravte „sťahovaciu tašku" s občerstvením, tabletom a omalovánkami. Naši sťahováci vedia byť ohľaduplní k rodinám s deťmi.'
        ]
      },
      {
        heading: 'Prvý večer v novom dome',
        paragraphs: [
          'Postavte detskú posteľ ako prvú — rutina spánku je kľúčová. Nechajte obľúbené hračky na dosah. Prejdite sa po novej štvrti v Bratislave — park, ihrisko, noví kamaráti pomôžu s adaptáciou.',
          'Rodinné sťahovanie plánujeme s väčšou časovou rezervou. Požiadajte o cenovú ponuku s uvedením veku detí a špeciálnych požiadaviek.'
        ]
      }
    ]
  },
  {
    slug: 'smart-technologie-stahovanie',
    title: 'Moderné technológie pri sťahovaní v Bratislave: GPS, digitálne protokoly',
    description:
      'Ako technológie zlepšujú sťahovanie v Bratislave — GPS sledovanie vozidiel, digitálne podpisy, online kalkulácia ceny a fotodokumentácia.',
    excerpt: 'GPS sledovanie, digitálne protokoly a online cenové ponuky — technológie v modernom sťahovaní v Bratislave.',
    date: '2024-02-17',
    keywords: ['sťahovanie technológie', 'GPS sledovanie sťahovanie', 'digitálne sťahovanie'],
    image: unsplash('photo-1551288049-bebda4e38f71'),
    imageAlt: 'Digitálna analytika a technológie v logistike sťahovania',
    readingTime: 4,
    sections: [
      {
        heading: 'Transparentnosť v reálnom čase',
        paragraphs: [
          'Sledovanie sťahovacej dodávky GPS v Bratislave — viete, kedy presne dorazíme. Digitálny protokol o prevzatí a odovzdaní s fotkami každej položky eliminuje spory. Podpis na tablete, kópia e-mailom.',
          'Online kalkulátor na webe odhadne cenu sťahovania podľa izieb a vzdialenosti. Presná ponuka príde do 60 minút po vyplnení formulára — bez čakania na obhliadku pri štandardných bytoch.'
        ]
      },
      {
        heading: 'Budúcnosť sťahovacích služieb',
        paragraphs: [
          'PWA aplikácia umožňuje objednať sťahovanie v Bratislave aj offline — po pripojení sa synchronizuje. Notifikácie o stave objednávky, história sťahovaní a vernostné body pre firmy.',
          'Technológie šetria čas aj peniaze — menej papierov, menej chýb. Vyskúšajte objednávku cez náš kontaktný formulár a porovnajte rýchlosť odpovede.'
        ]
      }
    ]
  },
  {
    slug: 'stahovanie-bratislava-cennik-2024',
    title: 'Cenník sťahovania Bratislava 2024: Hodinové sadzby a doplnkové služby',
    description:
      'Kompletný cenník sťahovania v Bratislave na rok 2024 — hodinové sadzby, dodávka, balenie, žeriav. Aktualizované ceny bez skrytých poplatkov.',
    excerpt: 'Aktuálny cenník sťahovania v Bratislave 2024 — hodinové sadzby, doplnky a čo je v cene zahrnuté.',
    date: '2024-02-18',
    keywords: ['cenník sťahovania 2024', 'sťahovanie bratislava cena', 'hodinová sadzba sťahovanie'],
    image: unsplash('photo-1554224155-6726b3ff84f4'),
    imageAlt: 'Kalkulácia ceny sťahovania v Bratislave',
    readingTime: 6,
    sections: [
      {
        heading: 'Hodinové sadzby 2024',
        paragraphs: [
          'Štandardný tím 2 sťahováci + dodávka: od 45 €/hodina. Tím 3 osoby pre ťažší nábytok: od 60 €/hodina. Minimálna objednávka 2 hodiny. Ceny platia pre Bratislavu I–V, okolie do 20 km bez príplatku.',
          'V cene je základné poistenie, folia na matrace a fixácia nábytku v dodávke. Príplatok za víkend +15 %, sviatok +25 %. Nočné sťahovanie (po 20:00) po dohode.'
        ]
      },
      {
        heading: 'Doplnkové služby a ceny',
        paragraphs: [
          'Balenie: od 25 €/hodina za osobu. Demontáž a montáž nábytku: podľa rozsahu. Žeriav / okienny zdvih: od 200 €. Skladovanie: od 8 €/m³ mesačne. Klavír: od 150 €.',
          'Kompletný interaktívny cenník nájdete na stránke cenník. Pre presnú kalkuláciu pošlite popis bytu — odpoveď do 60 minút v pracovných dňoch.'
        ]
      }
    ]
  },
  {
    slug: 'referencie-klientov',
    title: 'Referencie a recenzie: Skúsenosti klientov so sťahovaním v Bratislave',
    description:
      'Reálne referencie od klientov sťahovania v Bratislave — byty, domy, firmy. Prečo nás odporúčajú a čo hovoria o kvalite služieb.',
    excerpt: 'Čo hovoria naši klienti o sťahovaní v Bratislave? Reálne príbehy a recenzie od domácností aj firiem.',
    date: '2024-02-19',
    keywords: ['referencie sťahovanie bratislava', 'recenzie sťahovacia firma', 'skúsenosti sťahovanie'],
    image: unsplash('photo-1600880292203-757bb62b4baf'),
    imageAlt: 'Spokojní klienti po úspešnom sťahovaní v Bratislave',
    readingTime: 5,
    sections: [
      {
        heading: 'Príbehy z Bratislavy',
        paragraphs: [
          '„Sťahovanie 3-izbového bytu z Karlovej Vsi do Ružinova — za 4 hodiny hotovo, nič poškodené." — Martin K. „Firemné sťahovanie kancelárie cez víkend, pondelok sme pracovali bez problémov." — TechStart s.r.o.',
          '„Ako expat som ocenil anglickú komunikáciu a pomoc s orientáciou v meste." — Sarah M. Tieto referencie zodpovedajú tomu, čo denne počujeme od klientov v Bratislave.'
        ]
      },
      {
        heading: 'Prečo nás klienti odporúčajú',
        paragraphs: [
          'Transparentné ceny bez prekvapení na konci, dochvíľnosť a ochota riešiť špeciálne požiadavky (klavír, žeriav, eko balenie). Hodnotenie 4,9/5 na Google a odporúčania od susedov sú pre nás najlepšou reklamou.',
          'Chcete zanechať recenziu alebo prečítať viac? Navštívte náš Google profil alebo nás kontaktujte — radi poskytneme kontakt na referenčných klientov v vašej mestskej časti.'
        ]
      }
    ]
  },
  {
    slug: 'faq-stahovanie-bratislava',
    title: 'Najčastejšie otázky o sťahovaní v Bratislave: Kompletné FAQ 2024',
    description:
      'Odpovede na TOP otázky o sťahovaní v Bratislave — cena, trvanie, poistenie, parkovanie, balenie. Všetko na jednom mieste pre Google aj zákazníkov.',
    excerpt: 'Koľko trvá sťahovanie? Čo ak prší? Odpovede na najčastejšie otázky o sťahovaní v Bratislave.',
    date: '2024-02-20',
    keywords: ['faq sťahovanie bratislava', 'otázky sťahovanie', 'sťahovanie bratislava info'],
    image: unsplash('photo-1454165804606-c3d57bc86b40'),
    imageAlt: 'Plánovanie a otázky pri sťahovaní v Bratislave',
    readingTime: 6,
    sections: [
      {
        heading: 'Cena a objednávka',
        paragraphs: [
          'Koľko stojí sťahovanie v Bratislave? Od 120 € za 1-izbový byt, presná cena po obhliadke alebo popise vecí. Ako objednať? Online formulár, telefón alebo e-mail — odpoveď do 60 minút. Kedy platiť? Záloha 20 % pri rezervácii, zvyšok po dokončení.',
          'Potrebujem obhliadku? Pri štandardných bytoch stačí popis a fotky. Pri ťažkých predmetoch alebo firemnom sťahovaní odporúčame obhliadku zdarma v Bratislave.'
        ]
      },
      {
        heading: 'Priebeh a praktické otázky',
        paragraphs: [
          'Ako dlho trvá sťahovanie 2-izbového bytu? 3–5 hodín vrátane nakladania a vykladania. Čo ak prší? Máme plachty a prispôsobíme postup — alebo presunieme termín. Parkovanie v centre? Pomôžeme s povolením na dočasné parkovanie.',
          'Kompletný zoznam otázok nájdete na stránke FAQ. Nevidíte odpoveď? Kontaktujte nás — radi poradíme s vaším konkrétnym prípadom sťahovania v Bratislave.'
        ]
      }
    ]
  }
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  posts.find((post) => post.slug === slug);
