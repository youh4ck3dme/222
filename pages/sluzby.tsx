import Image from 'next/image';
import Link from 'next/link';
import { NextSeo, LocalBusinessJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { ContactCTA } from '@/components/ContactCTA';
import { ServiceCard } from '@/components/ServiceCard';
import { serviceAreas, services, servicesHeroAlt, servicesHeroImage } from '@/data/services';
import { getLocalBusinessJsonLd, pageSeo, siteUrl } from '@/lib/seo';

export default function SluzbyPage() {
  const seo = pageSeo({
    title: 'Služby sťahovania Bratislava | Byty, kancelárie, klavíry, sklad',
    description:
      'Kompletný prehľad sťahovacích služieb v Bratislave — byty, firmy, balenie, klavíry, skladovanie a medzinárodné presuny. Ceny od 120 €. Ponuka do 60 min.',
    path: '/sluzby',
    openGraph: {
      images: [{ url: servicesHeroImage, width: 1200, height: 630, alt: servicesHeroAlt }]
    }
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <LocalBusinessJsonLd {...getLocalBusinessJsonLd()} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Služby sťahovania Bratislava',
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                name: service.title,
                description: service.description,
                url: service.blogSlug ? `${siteUrl}/blog/${service.blogSlug}` : `${siteUrl}/sluzby`,
                provider: {
                  '@type': 'MovingCompany',
                  name: 'Bratislava Sťahovanie'
                },
                areaServed: 'Bratislava'
              }
            }))
          })
        }}
      />

      <article className="section services-page">
        <header className="services-page__header">
          <div className="services-page__intro">
            <h1>Služby sťahovania v Bratislave</h1>
            <p className="services-page__lead">
              Profesionálne sťahovanie bytov, kancelárií a špecializovaných zásahov v celom Bratislave a
              okolí. Každá služba zahŕňa poistenie, skúsený tím a transparentné ceny bez skrytých poplatkov.
            </p>
            <Link href="/cennik" className="services-page__cta">
              Pozrieť cenník →
            </Link>
          </div>
          <div className="services-page__hero">
            <Image
              src={servicesHeroImage}
              alt={servicesHeroAlt}
              width={1200}
              height={630}
              priority
              className="services-page__image"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </header>

        <section className="services-grid-section">
          <h2>Naše sťahovacie služby</h2>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        <section className="services-areas">
          <h2>Oblasti pôsobenia v Bratislave</h2>
          <p>Pokrývame všetky mestské časti a okolie do 30 km:</p>
          <ul className="services-areas__list">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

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
