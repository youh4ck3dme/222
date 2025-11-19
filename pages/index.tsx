import { NextSeo, LocalBusinessJsonLd, FAQPageJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { ServicesGrid } from '@/components/ServicesGrid';
import { BlogList } from '@/components/BlogList';
import { FAQSection } from '@/components/FAQSection';
import { ContactCTA } from '@/components/ContactCTA';
import { faq } from '@/data/faq';
import { getFaqJsonLd, getLocalBusinessJsonLd, pageSeo } from '@/lib/seo';

export default function Home() {
  const seo = pageSeo({
    title: 'Sťahovanie Bratislava — Lokálne služby do 60 minút',
    description: 'Optimalizované Next.js PWA s offline podporou pre sťahovanie v Bratislave.',
    path: '/'
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <LocalBusinessJsonLd {...getLocalBusinessJsonLd()} />
      <FAQPageJsonLd {...getFaqJsonLd(faq)} />
      <Hero />
      <ServicesGrid />
      <BlogList />
      <FAQSection />
      <ContactCTA />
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
