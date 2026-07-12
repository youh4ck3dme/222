import { render, screen } from '@testing-library/react';
import { BlogList } from '@/components/BlogList';
import { posts } from '@/data/posts';

jest.mock('@/components/BlogCard', () => ({
  BlogCard: ({ post }: { post: { slug: string } }) => <div data-testid="blog-card">{post.slug}</div>
}));

jest.mock('@/data/posts', () => {
  const makePost = (slug: string) => ({
    slug,
    title: `Title ${slug}`,
    description: 'desc',
    excerpt: 'excerpt',
    date: '2024-01-01',
    keywords: [],
    image: 'https://images.unsplash.com/example',
    imageAlt: 'alt',
    readingTime: 3,
    sections: []
  });

  return {
    posts: Array.from({ length: 9 }, (_, i) => makePost(`post-${i + 1}`))
  };
});

describe('BlogList', () => {
  it('renders only the first 6 posts as cards', () => {
    render(<BlogList />);
    const cards = screen.getAllByTestId('blog-card');
    expect(cards).toHaveLength(6);
    expect(cards.map((card) => card.textContent)).toEqual(posts.slice(0, 6).map((post) => post.slug));
  });

  it('shows the total post count in the "view all" link', () => {
    render(<BlogList />);
    const link = screen.getByRole('link', { name: new RegExp(`Všetky články \\(${posts.length}\\)`) });
    expect(link).toHaveAttribute('href', '/blog');
  });

  it('renders the section heading and intro copy', () => {
    render(<BlogList />);
    expect(screen.getByRole('heading', { level: 2, name: 'Blog o sťahovaní v Bratislave' })).toBeInTheDocument();
  });
});