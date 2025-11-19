import { NextSeo } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { pageSeo } from '@/lib/seo';

export default function Page() {
  const seo = pageSeo({
    title: 'Sťahovanie Bratislava — Kontakt',
    description: 'Kontakt stránka optimalizovaná pre lokálne kľúčové slová.',
    path: '/kontakt'
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <section className="section">
        <h1>Kontakt</h1>
        <p>Obsah je pripravený na ďalšie rozšírenie podľa obsahovej stratégie.</p>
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
