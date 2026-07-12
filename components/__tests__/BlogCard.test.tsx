import { render, screen } from '@testing-library/react';
import { BlogCard } from '@/components/BlogCard';
import type { BlogPost } from '@/data/posts';

const mockPost: BlogPost = {
  slug: 'test-post',
  title: 'Testovací článok o sťahovaní',
  description: 'Popis testovacieho článku.',
  excerpt: 'Krátky výťah testovacieho článku.',
  date: '2024-03-15',
  keywords: ['sťahovanie', 'test', 'bratislava'],
  image: 'https://images.unsplash.com/photo-test?auto=format&fit=crop&w=1200&q=80',
  imageAlt: 'Testovací obrázok',
  readingTime: 5,
  sections: []
};

describe('BlogCard', () => {
  it('renders the post title linking to the detail page', () => {
    render(<BlogCard post={mockPost} />);
    const titleLink = screen.getByRole('link', { name: mockPost.title });
    expect(titleLink).toHaveAttribute('href', `/blog/${mockPost.slug}`);
  });

  it('renders the excerpt text', () => {
    render(<BlogCard post={mockPost} />);
    expect(screen.getByText(mockPost.excerpt)).toBeInTheDocument();
  });

  it('renders the reading time and a formatted (sk-SK) date', () => {
    render(<BlogCard post={mockPost} />);
    expect(screen.getByText(`${mockPost.readingTime} min čítania`)).toBeInTheDocument();

    const time = screen.getByText(new Date(mockPost.date).toLocaleDateString('sk-SK'));
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('dateTime', mockPost.date);
  });

  it('renders a tag for every keyword', () => {
    render(<BlogCard post={mockPost} />);
    mockPost.keywords.forEach((keyword) => {
      expect(screen.getByText(keyword)).toBeInTheDocument();
    });
  });

  it('renders the image with the correct src and alt text', () => {
    render(<BlogCard post={mockPost} />);
    const image = screen.getByAltText(mockPost.imageAlt);
    expect(image).toHaveAttribute('src', mockPost.image);
  });

  it('wraps the image in a link pointing to the article', () => {
    render(<BlogCard post={mockPost} />);
    const image = screen.getByAltText(mockPost.imageAlt);
    const imageLink = image.closest('a');
    expect(imageLink).toHaveAttribute('href', `/blog/${mockPost.slug}`);
  });

  it('renders a call-to-action link pointing to the article', () => {
    render(<BlogCard post={mockPost} />);
    const cta = screen.getByRole('link', { name: /Čítať článok/ });
    expect(cta).toHaveAttribute('href', `/blog/${mockPost.slug}`);
  });

  it('renders no tags when the keywords array is empty', () => {
    const postWithoutKeywords: BlogPost = { ...mockPost, keywords: [] };
    render(<BlogCard post={postWithoutKeywords} />);
    const keywordsContainer = document.querySelector('.blog-card__keywords');
    expect(keywordsContainer).toBeEmptyDOMElement();
  });
});