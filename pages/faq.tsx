import { NextSeo, FAQPageJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { faq } from '@/data/faq';
import { pageSeo, getFaqJsonLd } from '@/lib/seo';

export default function FAQPage() {
  const seo = pageSeo({
    title: 'FAQ — Sťahovanie Bratislava',
    description: 'Najčastejšie otázky s JSON-LD značkovaním pre Google Rich Results.',
    path: '/faq'
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <FAQPageJsonLd {...getFaqJsonLd(faq)} />
      <section className="section">
        <h1>FAQ</h1>
        {faq.map((item) => (
          <article key={item.question}>
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </article>
        ))}
      </section>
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
