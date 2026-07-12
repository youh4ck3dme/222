import { DefaultSeoProps, NextSeoProps } from 'next-seo';

export const siteUrl = 'https://www.bratislava-stahovanie.sk';

export const defaultSeo: DefaultSeoProps = {
  title: 'Sťahovanie Bratislava | Rýchle a bezpečné služby',
  description:
    'Profesionálne sťahovanie v Bratislave a okolí. PWA aplikácia s offline podporou, optimalizovaná pre Core Web Vitals a lokálne SEO.',
  canonical: siteUrl,
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Sťahovanie Bratislava',
    description: 'Sťahovanie bytov, domov aj kancelárií v Bratislave.',
    images: [
      {
        url: `${siteUrl}/icons/og-image.svg`,
        width: 1200,
        height: 630,
        alt: 'Sťahovanie Bratislava'
      }
    ]
  },
  twitter: {
    handle: '@stahovanieba',
    site: '@stahovanieba',
    cardType: 'summary_large_image'
  }
};

export const buildCanonical = (path: string): string => `${siteUrl}${path}`;

export const getLocalBusinessJsonLd = () => ({
  type: 'MovingCompany',
  id: `${siteUrl}/#localbusiness`,
  name: 'Bratislava Sťahovanie',
  description: 'Profesionálne sťahovanie bytov, domov a kancelárií v Bratislave a okolí.',
  url: siteUrl,
  images: [`${siteUrl}/icons/maskable-512.svg`],
  telephone: '+421-900-123-456',
  address: {
    streetAddress: 'Panská 1',
    addressLocality: 'Bratislava',
    addressRegion: 'Bratislavský kraj',
    postalCode: '811 01',
    addressCountry: 'SK'
  },
  openingHours: [
    {
      opens: '08:00',
      closes: '20:00',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    }
  ],
  sameAs: ['https://www.facebook.com/stahovanieba', 'https://www.instagram.com/stahovanieba']
});

export const getFaqJsonLd = (faq: { question: string; answer: string }[]) => ({
  mainEntity: faq.map(({ question, answer }) => ({
    questionName: question,
    acceptedAnswerText: answer
  }))
});

export const getBlogPostingJsonLd = (post: {
  title: string;
  description: string;
  date: string;
  slug: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.description,
  datePublished: post.date,
  author: {
    '@type': 'Organization',
    name: 'Bratislava Sťahovanie'
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bratislava Sťahovanie',
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/icons/maskable-512.svg`
    }
  },
  mainEntityOfPage: `${siteUrl}/blog/${post.slug}`
});

export const pageSeo = (props: Partial<NextSeoProps> & { path?: string }): NextSeoProps => {
  const canonical = props.canonical ?? buildCanonical(props.path ?? '');
  return {
    ...props,
    canonical,
    openGraph: {
      ...defaultSeo.openGraph,
      ...props.openGraph,
      url: canonical,
      title: props.title ?? defaultSeo.title,
      description: props.description ?? defaultSeo.description
    }
  };
};
