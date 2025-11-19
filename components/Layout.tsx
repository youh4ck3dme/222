import { ReactNode, memo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { navLinks } from '@/data/navigation';

interface LayoutProps {
  children: ReactNode;
}

const LayoutComponent = ({ children }: LayoutProps) => {
  const { locale } = useRouter();

  return (
    <>
      <header className="section" style={{ padding: '1rem 0' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" aria-label="Sťahovanie Bratislava domov">
            <strong>Sťahovanie BA</strong>
          </Link>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} hrefLang={locale}>
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="section" style={{ padding: '2rem 0', fontSize: '0.85rem' }}>
        <p>© {new Date().getFullYear()} Bratislava Sťahovanie — PWA optimalizovaná pre Core Web Vitals.</p>
      </footer>
    </>
  );
};

export const Layout = memo(LayoutComponent);
