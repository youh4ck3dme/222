import { getFaqJsonLd, getLocalBusinessJsonLd } from '@/lib/seo';

describe('getLocalBusinessJsonLd', () => {
  it('returns the flat "type" shape expected by next-seo, not raw schema.org keys', () => {
    const result = getLocalBusinessJsonLd();
    expect(result.type).toBe('MovingCompany');
    expect(result).not.toHaveProperty('@type');
    expect(result).not.toHaveProperty('@context');
  });

  it('includes the business identity, description and contact details', () => {
    const result = getLocalBusinessJsonLd();
    expect(result.name).toBe('Bratislava Sťahovanie');
    expect(result.description).toBe(
      'Profesionálne sťahovanie bytov, domov a kancelárií v Bratislave a okolí.'
    );
    expect(result.telephone).toBe('+421-900-123-456');
    expect(result.url).toBe('https://www.bratislava-stahovanie.sk');
    expect(result.id).toBe('https://www.bratislava-stahovanie.sk/#localbusiness');
    expect(result.images).toEqual(['https://www.bratislava-stahovanie.sk/icons/maskable-512.svg']);
  });

  it('provides the address as a flat object without nested @type metadata', () => {
    const result = getLocalBusinessJsonLd();
    expect(result.address).toEqual({
      streetAddress: 'Panská 1',
      addressLocality: 'Bratislava',
      addressRegion: 'Bratislavský kraj',
      postalCode: '811 01',
      addressCountry: 'SK'
    });
    expect(result.address).not.toHaveProperty('@type');
  });

  it('provides opening hours as a flat array without @type wrappers', () => {
    const result = getLocalBusinessJsonLd();
    expect(result.openingHours).toEqual([
      {
        opens: '08:00',
        closes: '20:00',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
      }
    ]);
    expect(result.openingHours[0]).not.toHaveProperty('@type');
  });

  it('includes social profile links', () => {
    const result = getLocalBusinessJsonLd();
    expect(result.sameAs).toEqual([
      'https://www.facebook.com/stahovanieba',
      'https://www.instagram.com/stahovanieba'
    ]);
  });
});

describe('getFaqJsonLd', () => {
  it('maps question/answer pairs to the questionName/acceptedAnswerText shape', () => {
    const faq = [
      { question: 'Koľko stojí sťahovanie?', answer: 'Od 120 €.' },
      { question: 'Ako dlho to trvá?', answer: '3-5 hodín.' }
    ];
    const result = getFaqJsonLd(faq);
    expect(result.mainEntity).toEqual([
      { questionName: 'Koľko stojí sťahovanie?', acceptedAnswerText: 'Od 120 €.' },
      { questionName: 'Ako dlho to trvá?', acceptedAnswerText: '3-5 hodín.' }
    ]);
  });

  it('does not include the legacy schema.org "@type"/"name"/"acceptedAnswer" keys', () => {
    const result = getFaqJsonLd([{ question: 'Q', answer: 'A' }]);
    const entry = result.mainEntity[0] as Record<string, unknown>;
    expect(entry).not.toHaveProperty('@type');
    expect(entry).not.toHaveProperty('name');
    expect(entry).not.toHaveProperty('acceptedAnswer');
  });

  it('returns an empty mainEntity array when given no FAQ items', () => {
    const result = getFaqJsonLd([]);
    expect(result.mainEntity).toEqual([]);
  });
});