import Image from 'next/image';
import Link from 'next/link';
import { memo } from 'react';
import { BlogPost } from '@/data/posts';

interface BlogCardProps {
  post: BlogPost;
}

const BlogCardComponent = ({ post }: BlogCardProps) => (
  <article className="blog-card">
    <Link href={`/blog/${post.slug}`} className="blog-card__image-link">
      <Image
        src={post.image}
        alt={post.imageAlt}
        width={800}
        height={450}
        className="blog-card__image"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </Link>
    <div className="blog-card__body">
      <div className="blog-card__meta">
        <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('sk-SK')}</time>
        <span>{post.readingTime} min čítania</span>
      </div>
      <h3 className="blog-card__title">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="blog-card__excerpt">{post.excerpt}</p>
      <div className="blog-card__keywords">
        {post.keywords.map((keyword) => (
          <span key={keyword} className="blog-card__tag">
            {keyword}
          </span>
        ))}
      </div>
      <Link href={`/blog/${post.slug}`} className="blog-card__cta">
        Čítať článok →
      </Link>
    </div>
  </article>
);

export const BlogCard = memo(BlogCardComponent);
