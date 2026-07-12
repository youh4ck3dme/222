const fs = require('fs');
const path = require('path');

describe('styles/globals.css', () => {
  const css = fs.readFileSync(path.join(__dirname, '../globals.css'), 'utf-8');

  it('is non-empty and has balanced braces', () => {
    expect(css.length).toBeGreaterThan(0);
    const openBraces = css.match(/{/g)?.length ?? 0;
    const closeBraces = css.match(/}/g)?.length ?? 0;
    expect(openBraces).toBe(closeBraces);
  });

  const expectedSelectors = [
    '.blog-section',
    '.blog-section__header',
    '.blog-section__all-link',
    '.blog-grid',
    '.blog-card',
    '.blog-card__image-link',
    '.blog-card__image',
    '.blog-card__body',
    '.blog-card__meta',
    '.blog-card__title',
    '.blog-card__excerpt',
    '.blog-card__keywords',
    '.blog-card__tag',
    '.blog-card__cta',
    '.blog-page',
    '.blog-page__header',
    '.blog-article',
    '.blog-article__header',
    '.blog-article__meta',
    '.blog-article__lead',
    '.blog-article__keywords',
    '.blog-article__hero',
    '.blog-article__image',
    '.blog-article__content',
    '.blog-article__footer',
    '.blog-article__back'
  ];

  it.each(expectedSelectors)('defines the "%s" selector introduced for the blog redesign', (selector) => {
    expect(css).toContain(selector);
  });

  it('keeps the pre-existing base selectors intact', () => {
    expect(css).toMatch(/:root\s*{/);
    expect(css).toMatch(/\.section\s*{/);
  });
});