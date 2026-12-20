import React from 'react';
import Link from '@docusaurus/Link';
import { ArrowUpRight } from 'lucide-react';

export default function ManualCard({
  title,
  description,
  icon: Icon,
  link,
}) {
  return (
    <Link to={link} className="manual-card">

      <div className="manual-card__header">
        <div className="manual-card__icon">
          <Icon size={24} aria-hidden="true" />
        </div>

        <ArrowUpRight
          className="manual-card__arrow"
          size={20}
          aria-hidden="true"
        />
      </div>

      <h3 className="manual-card__title">
        {title}
      </h3>

      <p className="manual-card__description">
        {description}
      </p>

    </Link>
  );
}