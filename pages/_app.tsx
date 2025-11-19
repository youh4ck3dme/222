import type { AppProps } from 'next/app';
import { DefaultSeo } from 'next-seo';
import { appWithTranslation } from 'next-i18next';
import { defaultSeo } from '@/lib/seo';
import '@/styles/globals.css';
import nextI18NextConfig from '../next-i18next.config.js';

function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <DefaultSeo {...defaultSeo} />
      <Component {...pageProps} />
    </>
  );
}

export default appWithTranslation(App, nextI18NextConfig);
