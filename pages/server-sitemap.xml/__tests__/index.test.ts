import { posts } from '@/data/posts';
import { siteUrl } from '@/lib/seo';

jest.mock('next-sitemap', () => ({
  getServerSideSitemapLegacy: jest.fn(() => ({ props: {} }))
}));

import { getServerSideSitemapLegacy } from 'next-sitemap';
import Sitemap, { getServerSideProps } from '../index';

describe('server-sitemap getServerSideProps', () => {
  beforeEach(() => {
    (getServerSideSitemapLegacy as jest.Mock).mockClear();
  });

  it('calls getServerSideSitemapLegacy with a field for every blog post', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ctx = {} as any;
    await getServerSideProps(ctx);

    expect(getServerSideSitemapLegacy).toHaveBeenCalledTimes(1);
    const [passedCtx, fields] = (getServerSideSitemapLegacy as jest.Mock).mock.calls[0];

    expect(passedCtx).toBe(ctx);
    expect(fields).toHaveLength(posts.length);
    fields.forEach((field: { loc: string; lastmod: string }, index: number) => {
      expect(field).toEqual({
        loc: `${siteUrl}/blog/${posts[index].slug}`,
        lastmod: posts[index].date
      });
    });
  });

  it('returns whatever getServerSideSitemapLegacy resolves with', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = await getServerSideProps({} as any);
    expect(result).toEqual({ props: {} });
  });
});

describe('Sitemap page component', () => {
  it('renders nothing (returns null)', () => {
    expect(Sitemap()).toBeNull();
  });
});