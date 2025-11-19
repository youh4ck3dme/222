import { memo } from 'react';

const services = [
  {
    title: 'Sťahovanie bytov',
    text: 'Lokalizované tímy pre Staré Mesto, Ružinov a Petržalku so znalosťou parkovacích povolení.'
  },
  {
    title: 'Firemné sťahovanie',
    text: 'Nočné presuny, inventarizácia a koordinácia s facility manažérmi.'
  },
  {
    title: 'Balenie a sklad',
    text: 'Eco-friendly materiály, opätovne použiteľné krabice a online tracking skladových položiek.'
  }
];

const ServicesGridComponent = () => (
  <section className="section" style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
    {services.map((service) => (
      <article key={service.title} style={{ background: '#fff', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 10px 25px rgba(31,117,254,0.08)' }}>
        <h3>{service.title}</h3>
        <p>{service.text}</p>
      </article>
    ))}
  </section>
);

export const ServicesGrid = memo(ServicesGridComponent);
