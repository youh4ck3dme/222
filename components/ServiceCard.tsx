import Image from 'next/image';
import Link from 'next/link';
import { memo } from 'react';
import { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
}

const ServiceCardComponent = ({ service }: ServiceCardProps) => (
  <article className="service-card">
    <Link href={service.blogSlug ? `/blog/${service.blogSlug}` : '/kontakt'} className="service-card__image-link">
      <Image
        src={service.image}
        alt={service.imageAlt}
        width={800}
        height={450}
        className="service-card__image"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </Link>
    <div className="service-card__body">
      <p className="service-card__price">{service.priceFrom}</p>
      <h3>
        <Link href={service.blogSlug ? `/blog/${service.blogSlug}` : '/kontakt'}>{service.title}</Link>
      </h3>
      <p className="service-card__excerpt">{service.excerpt}</p>
      <ul className="service-card__features">
        {service.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {service.blogSlug && (
        <Link href={`/blog/${service.blogSlug}`} className="service-card__cta">
          Viac informácií →
        </Link>
      )}
    </div>
  </article>
);

export const ServiceCard = memo(ServiceCardComponent);
