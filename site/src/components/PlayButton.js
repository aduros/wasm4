import React from 'react';
import Link from '@docusaurus/Link';

export default function PlayButton ({ slug, title, author, colWidth }) {
    return (
        <div className={`col col--${colWidth || 2} margin-vert--md col-cart`}>
          <div className="cart card">
            <Link to={`/play/${slug}`}>
                <div className="card__image">
                  <img
                    src={`/carts/${slug}.png`}
                    alt={title}
                    className="screenshot"
                  />
                </div>
                <div className="card__footer">
                  <div className="avatar__name">{title}</div>
                  <small className="avatar__subtitle">{author}</small>
                </div>
            </Link>
          </div>
        </div>
    );
}
