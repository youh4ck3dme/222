export interface FAQItem {
  question: string;
  answer: string;
}

export const faq: FAQItem[] = [
  {
    question: 'Ako dlho dopredu si mám rezervovať termín?',
    answer: 'V hlavnej sezóne odporúčame rezerváciu 2-3 týždne dopredu, mimo sezóny stačí niekoľko dní.'
  },
  {
    question: 'Ponúkate baliaci materiál?',
    answer: 'Áno, krabice, bublinkové fólie aj ekologické prepravky vám doručíme ešte pred sťahovaním.'
  },
  {
    question: 'Ako prebieha platba?',
    answer: 'Po sťahovaní vystavíme digitálnu faktúru s možnosťou platby kartou, prevodom alebo hotovosťou.'
  },
  {
    question: 'Máte poistenie?',
    answer: 'Každá zákazka je poistená do 50 000 €, v prípade potreby zabezpečíme pripoistenie.'
  },
  {
    question: 'Viete pomôcť s recykláciou starého nábytku?',
    answer: 'Áno, zabezpečujeme ekologickú likvidáciu a potvrdenie o odovzdaní odpadu.'
  }
];
