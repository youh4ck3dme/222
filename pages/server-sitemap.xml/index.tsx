import { GetServerSideProps } from 'next';
import { getServerSideSitemapLegacy } from 'next-sitemap';
import { posts } from '@/data/posts';
import { siteUrl } from '@/lib/seo';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const fields = posts.map((post) => ({
    loc: `${siteUrl}/blog/${post.slug}`,
    lastmod: post.date
  }));

  return getServerSideSitemapLegacy(ctx, fields);
};

export default function Sitemap() {
  return null;
}
