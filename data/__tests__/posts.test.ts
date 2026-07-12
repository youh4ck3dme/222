import { posts, getPostBySlug } from '@/data/posts';

describe('posts data', () => {
  it('contains at least one post', () => {
    expect(posts.length).toBeGreaterThan(0);
  });

  it('has unique slugs across all posts', () => {
    const slugs = posts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('every post has the required fields populated', () => {
    posts.forEach((post) => {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.description.length).toBeGreaterThan(0);
      expect(post.excerpt.length).toBeGreaterThan(0);
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Array.isArray(post.keywords)).toBe(true);
      expect(post.keywords.length).toBeGreaterThan(0);
      expect(typeof post.readingTime).toBe('number');
      expect(post.readingTime).toBeGreaterThan(0);
      expect(Array.isArray(post.sections)).toBe(true);
      expect(post.sections.length).toBeGreaterThan(0);
    });
  });

  it('generates image URLs pointing at images.unsplash.com', () => {
    posts.forEach((post) => {
      expect(post.image).toMatch(/^https:\/\/images\.unsplash\.com\//);
      expect(post.image).toContain('auto=format');
    });
  });

  it('provides a non-empty imageAlt description for every post', () => {
    posts.forEach((post) => {
      expect(post.imageAlt.length).toBeGreaterThan(0);
    });
  });

  it('has sections with a heading and at least one non-empty paragraph', () => {
    posts.forEach((post) => {
      post.sections.forEach((section) => {
        expect(section.heading.length).toBeGreaterThan(0);
        expect(Array.isArray(section.paragraphs)).toBe(true);
        expect(section.paragraphs.length).toBeGreaterThan(0);
        section.paragraphs.forEach((paragraph) => {
          expect(paragraph.length).toBeGreaterThan(0);
        });
      });
    });
  });
});

describe('getPostBySlug', () => {
  it('returns the matching post for a known slug', () => {
    const target = posts[0];
    expect(getPostBySlug(target.slug)).toEqual(target);
  });

  it('returns undefined for an unknown slug', () => {
    expect(getPostBySlug('does-not-exist')).toBeUndefined();
  });

  it('returns undefined for an empty string slug', () => {
    expect(getPostBySlug('')).toBeUndefined();
  });
});