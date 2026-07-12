require('@testing-library/jest-dom');

// next/image renders extra runtime logic (loaders, blur placeholders, etc.) that
// isn't relevant for component-level unit tests. Render a plain <img> so tests can
// assert on the props (src, alt, sizes, ...) that our components pass through.
jest.mock('next/image', () => {
  const React = require('react');
  return {
    __esModule: true,
    default: function NextImageMock({ priority, ...rest }) {
      return React.createElement('img', rest);
    }
  };
});

// next/link needs an app/pages router context for prefetching. Our unit tests don't
// render inside a Next.js router, so render a plain anchor tag instead.
jest.mock('next/link', () => {
  const React = require('react');
  return {
    __esModule: true,
    default: function NextLinkMock({ href, children, ...rest }) {
      return React.createElement('a', { href, ...rest }, children);
    }
  };
});