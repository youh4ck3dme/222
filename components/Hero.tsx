import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { memo } from 'react';
import { useTranslation } from 'next-i18next';

const MapPreview = dynamic(() => import('./MapPreview'), { ssr: false, loading: () => <p>Načítavam mapu…</p> });

const HeroComponent = () => {
  const { t } = useTranslation('common');

  return (
    <section className="section" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
      <div>
        <p style={{ textTransform: 'uppercase', color: 'var(--brand)', fontWeight: 600 }}>Hyper-local Bratislava</p>
        <h1>{t('hero.title')}</h1>
        <p>
          Optimalizované PWA riešenie s offline podporou vám umožní sledovať každé sťahovanie v reálnom čase. Dostupné aj v slovenskej a
          anglickej lokalizácii.
        </p>
        <ul>
          <li>LCP &lt; 2.5s vďaka optimalizovaným obrázkom</li>
          <li>TBT &lt; 200ms s memoizovanými komponentmi</li>
          <li>Automatická sitemap, robots.txt a štruktúrované dáta</li>
        </ul>
        <Link href="/kontakt" style={{ background: 'var(--brand)', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', display: 'inline-block' }}>
          {t('hero.cta')}
        </Link>
      </div>
      <div>
        <Image
          src="/icons/hero-truck.svg"
          alt="Sťahovacie auto v Bratislave"
          width={640}
          height={480}
          priority
          sizes="(max-width: 768px) 100vw, 640px"
          style={{ width: '100%', height: 'auto', borderRadius: '1rem' }}
        />
        <MapPreview />
      </div>
    </section>
  );
};

export const Hero = memo(HeroComponent);
