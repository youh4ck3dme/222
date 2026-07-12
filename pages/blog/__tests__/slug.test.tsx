import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import BlogDetail, { getStaticPaths, getStaticProps } from '../[slug]';
import { posts } from '@/data/posts';
import { siteUrl } from '@/lib/seo';

jest.mock('@/components/Layout', () => ({
  Layout: ({ children }: { children: ReactNode }) => <div data-testid="layout">{children}</div>
}));

jest.mock('next-seo', () => ({
  NextSeo: (props: Record<string, unknown>) => (
    <div data-testid="next-seo" data-props={JSON.stringify(props)} />
  ),
  ArticleJsonLd: (props: Record<string, unknown>) => (
    <div data-testid="article-json-ld" data-props={JSON.stringify(props)} />
  )
}));

jest.mock('next-i18next/serverSideTranslations', () => ({
  serverSideTranslations: jest.fn(() => Promise.resolve({ _nextI18Next: { initialLocale: 'sk' } }))
}));

const samplePost = posts[0];

describe('BlogDetail', () => {
  it('renders the post title, description and reading metadata', () => {
    render(<BlogDetail post={samplePost} />);
    expect(screen.getByRole('heading', { level: 1, name: samplePost.title })).toBeInTheDocument();
    expect(screen.getByText(samplePost.description)).toBeInTheDocument();
    expect(screen.getByText(`${samplePost.readingTime} min čítania`)).toBeInTheDocument();
  });

  it('renders every keyword tag', () => {
    render(<BlogDetail post={samplePost} />);
    samplePost.keywords.forEach((keyword) => {
      expect(screen.getAllByText(keyword).length).toBeGreaterThan(0);
    });
  });

  it('renders the hero image with the post image and alt text', () => {
    render(<BlogDetail post={samplePost} />);
    const heroImage = screen.getByAltText(samplePost.imageAlt);
    expect(heroImage).toHaveAttribute('src', samplePost.image);
  });

  it('renders every section heading and its paragraphs', () => {
    render(<BlogDetail post={samplePost} />);
    samplePost.sections.forEach((section) => {
      expect(screen.getByRole('heading', { level: 2, name: section.heading })).toBeInTheDocument();
      section.paragraphs.forEach((paragraph) => {
        expect(screen.getByText(paragraph)).toBeInTheDocument();
      });
    });
  });

  it('links back to the blog index and to related internal pages', () => {
    render(<BlogDetail post={samplePost} />);
    expect(screen.getByRole('link', { name: '← Späť na blog' })).toHaveAttribute('href', '/blog');
    expect(screen.getByRole('link', { name: 'sťahovanie v Bratislave' })).toHaveAttribute(
      'href',
      '/sluzby'
    );
    expect(screen.getByRole('link', { name: 'cenník' })).toHaveAttribute('href', '/cennik');
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/faq');
    expect(screen.getByRole('link', { name: 'kontaktujte' })).toHaveAttribute('href', '/kontakt');
  });

  it('passes ArticleJsonLd the post image, url and publish date', () => {
    render(<BlogDetail post={samplePost} />);
    const props = JSON.parse(
      screen.getByTestId('article-json-ld').getAttribute('data-props') as string
    );
    expect(props.url).toBe(`${siteUrl}/blog/${samplePost.slug}`);
    expect(props.images).toEqual([samplePost.image]);
    expect(props.datePublished).toBe(samplePost.date);
  });
});

describe('getStaticPaths', () => {
  it('returns a path for every post with fallback disabled', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await getStaticPaths({} as any);
    expect(result.fallback).toBe(false);
    expect(result.paths).toEqual(posts.map((post) => ({ params: { slug: post.slug } })));
  });
});

describe('getStaticProps', () => {
  it('resolves the matching post for a valid slug param', async () => {
    const result = await getStaticProps({
      params: { slug: samplePost.slug },
      locale: 'sk'
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
    expect(result).toHaveProperty('props');
    expect((result as { props: { post: typeof samplePost } }).props.post).toEqual(samplePost);
  });

  it('resolves with an undefined post for an unknown slug', async () => {
    const result = await getStaticProps({
      params: { slug: 'unknown-slug' },
      locale: 'sk'
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
    expect((result as { props: { post: unknown } }).props.post).toBeUndefined();
  });
});