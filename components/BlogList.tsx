import Link from 'next/link';
import { memo } from 'react';
import { posts } from '@/data/posts';

const BlogListComponent = () => (
  <section className="section">
    <h2>Obsahová stratégia (20+ článkov)</h2>
    <p>Long-tail kľúčové slová zamerané na Bratislavu a okolie.</p>
    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
      {posts.map((post) => (
        <article key={post.slug} style={{ background: '#fff', borderRadius: '1rem', padding: '1rem' }}>
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <small>{new Date(post.date).toLocaleDateString('sk-SK')}</small>
          <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {post.keywords.map((keyword) => (
              <span key={keyword} style={{ background: 'var(--bg)', padding: '0.25rem 0.5rem', borderRadius: '999px', fontSize: '0.75rem' }}>
                #{keyword}
              </span>
            ))}
          </div>
          <Link href={`/blog/${post.slug}`}>Čítať viac</Link>
        </article>
      ))}
    </div>
  </section>
);

export const BlogList = memo(BlogListComponent);
