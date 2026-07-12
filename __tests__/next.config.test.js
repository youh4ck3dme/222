describe('next.config.js', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const nextConfig = require('../next.config.js');

  it('keeps the avif/webp image formats configured', () => {
    expect(nextConfig.images.formats).toEqual(['image/avif', 'image/webp']);
  });

  it('allows remote images to be served from images.unsplash.com', () => {
    expect(nextConfig.images.remotePatterns).toEqual([
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**'
      }
    ]);
  });

  it('does not allow arbitrary remote image hosts', () => {
    const allowedHosts = nextConfig.images.remotePatterns.map((pattern) => pattern.hostname);
    expect(allowedHosts).not.toContain('*');
    expect(allowedHosts).toEqual(['images.unsplash.com']);
  });

  it('leaves the existing locale configuration untouched', () => {
    expect(nextConfig.i18n).toEqual({ locales: ['sk', 'en'], defaultLocale: 'sk' });
  });
});