import { memo } from 'react';
import { faq } from '@/data/faq';

const FAQSectionComponent = () => (
  <section className="section" id="faq">
    <h2>Často kladené otázky</h2>
    <div>
      {faq.map((item) => (
        <details key={item.question} style={{ marginBottom: '0.75rem' }}>
          <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export const FAQSection = memo(FAQSectionComponent);
