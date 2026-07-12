import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import BlogPage, { getStaticProps } from '../index';
import { posts } from '@/data/posts';
import { siteUrl } from '@/lib/seo';

jest.mock('@/components/Layout', () => ({
  Layout: ({ children }: { children: ReactNode }) => <div data-testid="layout">{children}</div>
}));

jest.mock('@/components/BlogCard', () => ({
  BlogCard: ({ post }: { post: { slug: string } }) => <div data-testid="blog-card">{post.slug}</div>
}));

jest.mock('next-seo', () => ({
  NextSeo: (props: Record<string, unknown>) => (
    <div data-testid="next-seo" data-props={JSON.stringify(props)} />
  ),
  CollectionPageJsonLd: (props: Record<string, unknown>) => (
    <div data-testid="collection-json-ld" data-props={JSON.stringify(props)} />
  )
}));

jest.mock('next-i18next/serverSideTranslations', () => ({
  serverSideTranslations: jest.fn(() => Promise.resolve({ _nextI18Next: { initialLocale: 'sk' } }))
}));

describe('BlogPage', () => {
  it('renders a BlogCard for every post', () => {
    render(<BlogPage />);
    expect(screen.getAllByTestId('blog-card')).toHaveLength(posts.length);
  });

  it('renders the page heading and intro copy', () => {
    render(<BlogPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Blog o sťahovaní v Bratislave' })
    ).toBeInTheDocument();
  });

  it('passes SEO title/description/canonical derived from pageSeo', () => {
    render(<BlogPage />);
    const seoProps = JSON.parse(screen.getByTestId('next-seo').getAttribute('data-props') as string);
    expect(seoProps.title).toBe('Blog o sťahovaní v Bratislave | Tipy, cenníky a rady 2024');
    expect(seoProps.canonical).toBe(`${siteUrl}/blog`);
  });

  it('provides a CollectionPageJsonLd entry for every post', () => {
    render(<BlogPage />);
    const jsonLdProps = JSON.parse(
      screen.getByTestId('collection-json-ld').getAttribute('data-props') as string
    );
    expect(jsonLdProps.hasPart).toHaveLength(posts.length);
    expect(jsonLdProps.hasPart[0]).toEqual({
      '@type': 'BlogPosting',
      headline: posts[0].title,
      description: posts[0].description,
      datePublished: posts[0].date,
      url: `${siteUrl}/blog/${posts[0].slug}`,
      image: posts[0].image
    });
  });
});

describe('getStaticProps', () => {
  it('resolves with translation props for the requested locale', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await getStaticProps({ locale: 'en' } as any);
    expect(result).toEqual({ props: { _nextI18Next: { initialLocale: 'sk' } } });
  });
});