import Image from 'next/image';
import Link from 'next/link';
import { NextSeo, FAQPageJsonLd, LocalBusinessJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { ContactCTA } from '@/components/ContactCTA';
import { PricingTable } from '@/components/PricingTable';
import {
  pricingFaq,
  pricingHeroAlt,
  pricingHeroImage,
  pricingPackages
} from '@/data/pricing';
import { getFaqJsonLd, getLocalBusinessJsonLd, pageSeo, siteUrl } from '@/lib/seo';

export default function CennikPage() {
  const seo = pageSeo({
    title: 'Cenník sťahovania Bratislava 2024 | Ceny bytov, kancelárií a doplnkov',
    description:
      'Transparentný cenník sťahovania v Bratislave — 1–4 izbové byty od 120 €, hodinové sadzby od 45 €, klavír, žeriav a skladovanie. Bez skrytých poplatkov. Ponuka do 60 min.',
    path: '/cennik',
    openGraph: {
      images: [{ url: pricingHeroImage, width: 1200, height: 630, alt: pricingHeroAlt }]
    }
  });

  const localBusiness = {
    ...getLocalBusinessJsonLd(),
    priceRange: '€€'
  };

  return (
    <Layout>
      <NextSeo {...seo} />
      <LocalBusinessJsonLd {...localBusiness} />
      <FAQPageJsonLd {...getFaqJsonLd(pricingFaq)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Sťahovanie bytov Bratislava',
            provider: {
              '@type': 'MovingCompany',
              name: 'Bratislava Sťahovanie',
              url: siteUrl
            },
            areaServed: {
              '@type': 'City',
              name: 'Bratislava'
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Cenník sťahovania Bratislava',
              itemListElement: pricingPackages.map((pkg) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: `Sťahovanie ${pkg.title}`
                },
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  price: pkg.priceFrom,
                  priceCurrency: 'EUR',
                  minPrice: pkg.priceFrom
                },
                description: pkg.subtitle
              }))
            }
          })
        }}
      />

      <article className="section pricing-page">
        <header className="pricing-page__header">
          <div className="pricing-page__intro">
            <h1>Cenník sťahovania Bratislava 2024</h1>
            <p className="pricing-page__lead">
              Transparentné ceny sťahovania bytov, domov a kancelárií v Bratislave a okolí. Žiadne
              skryté poplatky — presnú sumu vám potvrdíme po popise vecí alebo bezplatnej obhliadke.
              Odpoveď na dopyt do 60 minút.
            </p>
            <div className="pricing-page__actions">
              <Link href="/kontakt" className="pricing-page__cta pricing-page__cta--primary">
                Nezáväzná ponuka zdarma
              </Link>
              <a href="tel:+421900123456" className="pricing-page__cta pricing-page__cta--secondary">
                +421 900 123 456
              </a>
            </div>
          </div>
          <div className="pricing-page__hero">
            <Image
              src={pricingHeroImage}
              alt={pricingHeroAlt}
              width={1200}
              height={630}
              priority
              className="pricing-page__image"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </header>

        <PricingTable />
        <ContactCTA />
      </article>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await import('next-i18next/serverSideTranslations').then(({ serverSideTranslations }) =>
      serverSideTranslations(locale ?? 'sk', ['common'])
    ))
  }
});
