import Image from 'next/image';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { NextSeo, ArticleJsonLd } from 'next-seo';
import { Layout } from '@/components/Layout';
import { posts, BlogPost } from '@/data/posts';
import { pageSeo, siteUrl } from '@/lib/seo';

interface BlogDetailProps {
  post: BlogPost;
}

export default function BlogDetail({ post }: BlogDetailProps) {
  const seo = pageSeo({
    title: `${post.title}`,
    description: post.description,
    path: `/blog/${post.slug}`,
    openGraph: {
      type: 'article',
      article: {
        publishedTime: post.date,
        tags: post.keywords
      },
      images: [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }]
    }
  });

  return (
    <Layout>
      <NextSeo {...seo} />
      <ArticleJsonLd
        type="BlogPosting"
        url={`${siteUrl}/blog/${post.slug}`}
        title={post.title}
        images={[post.image]}
        datePublished={post.date}
        authorName="Bratislava Sťahovanie"
        description={post.description}
      />
      <article className="section blog-article">
        <header className="blog-article__header">
          <div className="blog-article__meta">
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('sk-SK')}</time>
            <span>{post.readingTime} min čítania</span>
          </div>
          <h1>{post.title}</h1>
          <p className="blog-article__lead">{post.description}</p>
          <div className="blog-article__keywords">
            {post.keywords.map((keyword) => (
              <span key={keyword} className="blog-card__tag">
                {keyword}
              </span>
            ))}
          </div>
        </header>

        <div className="blog-article__hero">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1200}
            height={630}
            priority
            className="blog-article__image"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>

        <div className="blog-article__content">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <footer className="blog-article__footer">
          <p>
            Potrebujete profesionálne <Link href="/sluzby">sťahovanie v Bratislave</Link>? Pozrite si
            náš <Link href="/cennik">cenník</Link>, odpovede v <Link href="/faq">FAQ</Link> alebo nás{' '}
            <Link href="/kontakt">kontaktujte</Link> pre nezáväznú cenovú ponuku do 60 minút.
          </p>
          <Link href="/blog" className="blog-article__back">
            ← Späť na blog
          </Link>
        </footer>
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
