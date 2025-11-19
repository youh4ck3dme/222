# Bratislava Sťahovanie — Next.js PWA

Optimalizovaná Next.js 14 PWA aplikácia, ktorá spĺňa požiadavky na Core Web Vitals, SEO, lokalizáciu a obsahovú stratégiu pre sťahovacie služby v Bratislave.

## Klúčové vlastnosti

- **Výkon:** Lazy loading obrázkov, dynamické importy, memoizované komponenty, PWA cache.
- **SEO:** next-seo + JSON-LD pre LocalBusiness, FAQ a BlogPosting, automatická sitemap/robots.txt.
- **PWA:** next-pwa, manifest, offline cache.
- **Lokalizácia:** next-i18next s jazykmi `sk` a `en`.
- **Obsah:** 20+ blogových tém a FAQ sekcia.

## Skripty

```bash
npm install
npm run dev        # lokálny vývoj
npm run build      # produkčný build
npm run start      # produkčný server
npm run sitemap    # generovanie sitemap/robots.txt
```
