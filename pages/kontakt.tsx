import Image from 'next/image';
import { NextSeo, LocalBusinessJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { ContactForm } from '@/components/ContactForm';
import {
  contactHeroAlt,
  contactHeroImage,
  contactInfo,
  mapEmbedUrl
} from '@/data/contact';
import { getLocalBusinessJsonLd, pageSeo } from '@/lib/seo';

export default function KontaktPage() {
  const seo = pageSeo({
    title: 'Kontakt — Sťahovanie Bratislava | Nezáväzná ponuka do 60 min',
    description:
      'Kontaktujte nás pre sťahovanie v Bratislave. Telefón +421 900 123 456, e-mail, formulár a mapa. Odpoveď do 60 minút. Bezplatná cenová ponuka.',
    path: '/kontakt',
    openGraph: {
      images: [{ url: contactHeroImage, width: 1200, height: 630, alt: contactHeroAlt }]
    }
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <LocalBusinessJsonLd {...getLocalBusinessJsonLd()} />

      <article className="section contact-page">
        <header className="contact-page__header">
          <div className="contact-page__intro">
            <h1>Kontakt — Sťahovanie Bratislava</h1>
            <p className="contact-page__lead">
              Vyplňte formulár, zavolajte alebo napíšte e-mail. Na dopyt o sťahovanie v Bratislave
              odpovedáme do 60 minút v pracovných dňoch. Cenová ponuka je nezáväzná a zdarma.
            </p>
          </div>
          <div className="contact-page__hero">
            <Image
              src={contactHeroImage}
              alt={contactHeroAlt}
              width={1200}
              height={630}
              priority
              className="contact-page__image"
              sizes="(max-width: 900px) 100vw, 560px"
            />
          </div>
        </header>

        <div className="contact-page__grid">
          <section className="contact-page__form-section">
            <h2>Nezáväzný dopyt</h2>
            <ContactForm />
          </section>

          <aside className="contact-page__info">
            <h2>Kontaktné údaje</h2>
            <dl className="contact-info">
              <div>
                <dt>Telefón</dt>
                <dd>
                  <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={contactInfo.emailHref}>{contactInfo.email}</a>
                </dd>
              </div>
              <div>
                <dt>Adresa</dt>
                <dd>{contactInfo.address}</dd>
              </div>
              <div>
                <dt>Otváracie hodiny</dt>
                <dd>{contactInfo.hours}</dd>
              </div>
              <div>
                <dt>Doba odpovede</dt>
                <dd>{contactInfo.responseTime}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <section className="contact-page__map">
          <h2>Kde nás nájdete</h2>
          <p>Pôsobíme v celom Bratislave a okolí do 30 km.</p>
          <iframe
            title="Mapa — Bratislava Sťahovanie"
            src={mapEmbedUrl}
            className="contact-page__map-frame"
            loading="lazy"
          />
        </section>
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
