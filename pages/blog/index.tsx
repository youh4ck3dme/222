import { NextSeo, CollectionPageJsonLd } from 'next-seo';
import { GetStaticProps } from 'next';
import { Layout } from '@/components/Layout';
import { posts } from '@/data/posts';
import { pageSeo, siteUrl } from '@/lib/seo';
import { BlogCard } from '@/components/BlogCard';

export default function BlogPage() {
  const seo = pageSeo({
    title: 'Blog o sťahovaní v Bratislave | Tipy, cenníky a rady 2024',
    description:
      '20+ odborných článkov o sťahovaní v Bratislave — ceny, príprava, kancelárie, klavíry a FAQ. Lokálne SEO tipy pre Google.sk od profesionálnych sťahovákov.',
    path: '/blog',
    openGraph: {
      images: [{ url: posts[0].image, width: 1200, height: 630, alt: posts[0].imageAlt }]
    }
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <CollectionPageJsonLd
        name="Blog o sťahovaní v Bratislave"
        description="Odborné články o sťahovaní bytov, domov a firiem v Bratislave a okolí."
        hasPart={posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url: `${siteUrl}/blog/${post.slug}`,
          image: post.image
        }))}
      />
      <section className="section blog-page">
        <header className="blog-page__header">
          <h1>Blog o sťahovaní v Bratislave</h1>
          <p>
            Praktické návody, aktuálne ceny a overené tipy pre každého, kto plánuje sťahovanie v
            Bratislave, Petržalke, Ružinove, Karlovej Vsi alebo okolí. Nájdite odpovede na svoje
            otázky a objednajte si profesionálne sťahovanie do 60 minút.
          </p>
        </header>
        <div className="blog-grid">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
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
