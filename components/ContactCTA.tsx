import { memo } from 'react';

const ContactCTAComponent = () => (
  <section className="section" style={{ background: '#fff', padding: '2rem', borderRadius: '1.5rem', marginTop: '2rem' }}>
    <h2>Pripravení na sťahovanie v Bratislave?</h2>
    <p>Vyžiadajte si personalizovanú ponuku do 15 minút. Podporujeme chat, telefonickú aj offline komunikáciu.</p>
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <a href="tel:+421900123456" style={{ background: 'var(--brand)', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '0.5rem' }}>
        Zavolať
      </a>
      <a href="mailto:info@bratislava-stahovanie.sk" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--brand)', borderRadius: '0.5rem' }}>
        Napísať e-mail
      </a>
    </div>
  </section>
);

export const ContactCTA = memo(ContactCTAComponent);
