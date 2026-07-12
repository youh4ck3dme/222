import Link from 'next/link';
import { memo } from 'react';
import {
  hourlyRates,
  includedInPrice,
  priceFactors,
  pricingAddons,
  pricingFaq,
  pricingPackages
} from '@/data/pricing';

const PricingTableComponent = () => (
  <>
    <section className="pricing-packages">
      <h2>Cenník sťahovania bytov v Bratislave</h2>
      <p className="pricing-section__lead">
        Orientačné ceny za kompletné sťahovanie vrátane dodávky a sťahovákov. Presnú sumu vám
        potvrdíme po popise vašich vecí alebo obhliadke.
      </p>
      <div className="pricing-grid">
        {pricingPackages.map((pkg) => (
          <article key={pkg.id} className={`pricing-card${pkg.popular ? ' pricing-card--popular' : ''}`}>
            {pkg.popular && <span className="pricing-card__badge">Najobľúbenejšie</span>}
            <h3>{pkg.title}</h3>
            <p className="pricing-card__subtitle">{pkg.subtitle}</p>
            <p className="pricing-card__price">{pkg.priceLabel}</p>
            <p className="pricing-card__duration">Trvanie: {pkg.duration}</p>
            <ul className="pricing-card__features">
              {pkg.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link href="/kontakt" className="pricing-card__cta">
              Získať ponuku
            </Link>
          </article>
        ))}
      </div>
    </section>

    <section className="pricing-hourly">
      <h2>Hodinové sadzby sťahovania</h2>
      <p className="pricing-section__lead">
        Flexibilná voľba pre kancelárie, čiastočné sťahovania alebo atypické zákazky v Bratislave.
      </p>
      <div className="pricing-hourly__grid">
        {hourlyRates.map((rate) => (
          <article key={rate.title} className="pricing-hourly__card">
            <h3>{rate.title}</h3>
            <p className="pricing-hourly__price">
              {rate.price}
              <span>{rate.unit}</span>
            </p>
            <p>{rate.description}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="pricing-addons">
      <h2>Doplnkové služby a príplatky</h2>
      <div className="pricing-addons__table">
        <table>
          <thead>
            <tr>
              <th>Služba</th>
              <th>Cena</th>
              <th>Popis</th>
            </tr>
          </thead>
          <tbody>
            {pricingAddons.map((addon) => (
              <tr key={addon.name}>
                <td data-label="Služba">{addon.name}</td>
                <td data-label="Cena">{addon.price}</td>
                <td data-label="Popis">{addon.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="pricing-included">
      <h2>Čo je zahrnuté v cene</h2>
      <ul className="pricing-included__list">
        {includedInPrice.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>

    <section className="pricing-factors">
      <h2>Čo ovplyvňuje cenu sťahovania v Bratislave</h2>
      {priceFactors.map((factor) => (
        <article key={factor.heading}>
          <h3>{factor.heading}</h3>
          <p>{factor.text}</p>
        </article>
      ))}
      <p>
        Podrobnejšie vysvetlenie nájdete v článku{' '}
        <Link href="/blog/cenik-stahovanie-bytov">Koľko stojí sťahovanie bytu v Bratislave</Link> alebo v
        sekcii <Link href="/sluzby">služby</Link>.
      </p>
    </section>

    <section className="pricing-faq">
      <h2>Otázky k cenníku sťahovania</h2>
      <div className="pricing-faq__list">
        {pricingFaq.map((item) => (
          <details key={item.question} className="pricing-faq__item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  </>
);

export const PricingTable = memo(PricingTableComponent);
