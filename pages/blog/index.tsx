import { NextSeo, BlogJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { posts } from '@/data/posts';
import { pageSeo, siteUrl } from '@/lib/seo';
import Link from 'next/link';

export default function BlogPage() {
  const seo = pageSeo({
    title: 'Blog o sťahovaní v Bratislave',
    description: '20+ článkov s long-tail kľúčovými slovami pre lokálne SEO.',
    path: '/blog'
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <BlogJsonLd
        url={`${siteUrl}/blog`}
        title="Blog Bratislava Sťahovanie"
        description="Obsahový plán optimalizovaný pre Google.sk"
        authorName="Bratislava Sťahovanie"
        images={[`${siteUrl}/icons/og-image.svg`]}
      />
      <section className="section">
        <h1>Blog</h1>
        {posts.map((post) => (
          <article key={post.slug} style={{ marginBottom: '1.5rem' }}>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.description}</p>
            <small>{new Date(post.date).toLocaleDateString('sk-SK')}</small>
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
