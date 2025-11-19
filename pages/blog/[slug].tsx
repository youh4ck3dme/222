import { GetStaticPaths, GetStaticProps } from 'next';
import { NextSeo, ArticleJsonLd } from 'next-seo';
import { Layout } from '@/components/Layout';
import { posts, BlogPost } from '@/data/posts';
import { pageSeo } from '@/lib/seo';

interface BlogDetailProps {
  post: BlogPost;
}

export default function BlogDetail({ post }: BlogDetailProps) {
  const seo = pageSeo({
    title: `${post.title} | Sťahovanie Bratislava`,
    description: post.description,
    path: `/blog/${post.slug}`
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <ArticleJsonLd
        type="BlogPosting"
        url={`https://www.bratislava-stahovanie.sk/blog/${post.slug}`}
        title={post.title}
        images={[`https://www.bratislava-stahovanie.sk/icons/og-image.svg`]}
        datePublished={post.date}
        authorName="Bratislava Sťahovanie"
        description={post.description}
      />
      <article className="section">
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        <p>
          Zverejnené: <strong>{new Date(post.date).toLocaleDateString('sk-SK')}</strong>
        </p>
        <p>
          Každý článok v našom obsahovom pláne podporuje long-tail kľúčové slová a zlepšuje topical authority v Google.sk. Pri optimalizácii používame
          interné prelinkovanie na služby, cenník aj FAQ sekcie.
        </p>
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: posts.map((post) => ({ params: { slug: post.slug } })),
  fallback: false
});

export const getStaticProps: GetStaticProps<BlogDetailProps> = async ({ params, locale }) => {
  const post = posts.find((item) => item.slug === params?.slug);
  return {
    props: {
      post: post as BlogPost,
      ...(await import('next-i18next/serverSideTranslations').then(({ serverSideTranslations }) =>
        serverSideTranslations(locale ?? 'sk', ['common'])
      ))
    }
  };
};
