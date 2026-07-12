import Link from 'next/link';
import { memo } from 'react';
import { posts } from '@/data/posts';
import { BlogCard } from '@/components/BlogCard';

const BlogListComponent = () => (
  <section className="section blog-section">
    <div className="blog-section__header">
      <h2>Blog o sťahovaní v Bratislave</h2>
      <p>
        Praktické rady, cenníky a tipy pre sťahovanie bytov, domov a kancelárií v Bratislave a okolí.
        Obsah optimalizovaný pre lokálne vyhľadávanie na Google.sk.
      </p>
      <Link href="/blog" className="blog-section__all-link">
        Všetky články ({posts.length}) →
      </Link>
    </div>
    <div className="blog-grid">
      {posts.slice(0, 6).map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  </section>
);

export const BlogList = memo(BlogListComponent);
