"use client";

import { useState } from "react";
import { Icon } from "./coffee-icon";

const reviews = [
  {
    quote:
      "Un endroit où l’on se souvient de votre commande et où le café est toujours encore meilleur. Mon nouveau petit rituel préféré.",
    name: "Amira Ben Salem",
    role: "Une habituée depuis le premier jour",
    initials: "AB",
  },
  {
    quote:
      "Un excellent café, une équipe adorable et un croissant aux amandes qui donne vraiment envie de se lever le matin.",
    name: "Youssef Karray",
    role: "Amateur de café et de pâtisseries",
    initials: "YK",
  },
  {
    quote:
      "Un lieu chaleureux et paisible où faire une pause dans une journée bien remplie. On sent le soin apporté à chaque tasse. Je repars toujours de meilleure humeur.",
    name: "Nour Trabelsi",
    role: "Une fidèle du quartier",
    initials: "NT",
  },
];

export function Testimonials() {
  const [activeReview, setActiveReview] = useState(0);
  const review = reviews[activeReview];

  function showReview(direction: number) {
    setActiveReview((current) => (current + direction + reviews.length) % reviews.length);
  }

  return (
    <section
      aria-labelledby="reviews-title"
      className="reviews-section"
      id="reviews"
    >
      <div className="page-width reviews-inner">
        <div className="reviews-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Quelques mots de nos clients
          </p>
          <h2 className="section-title" id="reviews-title">
            Votre avis sur notre café <em>nous est précieux.</em>
          </h2>
          <p className="section-intro">
            Merci de nous faire une place dans votre journée.
          </p>
          <div aria-label="5 étoiles sur 5" className="review-stars">
            ★★★★★ <span>5,0 — les avis de nos clients</span>
          </div>
        </div>

        <div aria-live="polite" className="testimonial-card">
          <span aria-hidden="true" className="testimonial-mark">
            <Icon name="quote" />
          </span>
          <div className="testimonial-content">
            <div className="testimonial-stars" aria-hidden="true">
              ★★★★★
            </div>
            <blockquote key={review.name}>{review.quote}</blockquote>
            <div className="review-person">
              <span aria-hidden="true" className="review-avatar">
                {review.initials}
              </span>
              <span>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </span>
            </div>
          </div>
          <div className="review-controls">
            <button
              aria-label="Avis précédent"
              className="review-control"
              onClick={() => showReview(-1)}
              type="button"
            >
              <Icon name="chevron-left" />
            </button>
            <span className="review-count">
              0{activeReview + 1} <span>/ 0{reviews.length}</span>
            </span>
            <button
              aria-label="Avis suivant"
              className="review-control review-control--next"
              onClick={() => showReview(1)}
              type="button"
            >
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
