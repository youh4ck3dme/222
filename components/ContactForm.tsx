import { FormEvent, memo, useState } from 'react';
import { contactInfo } from '@/data/contact';

const ContactFormComponent = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const phone = String(data.get('phone') ?? '');
    const date = String(data.get('date') ?? '');
    const message = String(data.get('message') ?? '');

    const subject = encodeURIComponent(`Dopyt na sťahovanie — ${name}`);
    const body = encodeURIComponent(
      `Meno: ${name}\nE-mail: ${email}\nTelefón: ${phone}\nTermín sťahovania: ${date}\n\nSpráva:\n${message}`
    );

    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form contact-form--success">
        <h3>Ďakujeme za dopyt!</h3>
        <p>
          Váš e-mailový klient sa otvoril s predvyplnenou správou. Ak sa neotvoril, napíšte nám na{' '}
          <a href={contactInfo.emailHref}>{contactInfo.email}</a> alebo zavolajte{' '}
          <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>.
        </p>
        <p>
          <small>{contactInfo.responseTime}</small>
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <label htmlFor="name">
          Meno a priezvisko *
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Ján Novák" />
        </label>
        <label htmlFor="email">
          E-mail *
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jan@email.sk" />
        </label>
      </div>
      <div className="contact-form__row">
        <label htmlFor="phone">
          Telefón *
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+421 900 000 000" />
        </label>
        <label htmlFor="date">
          Preferovaný termín sťahovania
          <input id="date" name="date" type="date" />
        </label>
      </div>
      <label htmlFor="message">
        Popis sťahovania *
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Veľkosť bytu, adresa odkiaľ/kam, poschodie, výťah, špeciálne požiadavky…"
        />
      </label>
      <button type="submit" className="contact-form__submit">
        Odoslať dopyt — ponuka do 60 min
      </button>
      <p className="contact-form__note">
        Odoslaním súhlasíte so spracovaním údajov za účelom cenovej ponuky. Vaše údaje nezdieľame s tretími stranami.
      </p>
    </form>
  );
};

export const ContactForm = memo(ContactFormComponent);
