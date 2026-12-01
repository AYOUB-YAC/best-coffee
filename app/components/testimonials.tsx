"use client";

import { useState } from "react";
import { Icon } from "./coffee-icon";

const reviews = [
  {
    quote:
      "The kind of place that remembers your order and somehow makes your coffee taste even better. My new favorite little corner of the day.",
    name: "Amira Ben Salem",
    role: "A regular since day one",
    initials: "AB",
  },
  {
    quote:
      "Beautiful coffee, genuinely lovely people, and the almond croissant is a very serious reason to get out of bed in the morning.",
    name: "Youssef Karray",
    role: "Coffee & pastry enthusiast",
    initials: "YK",
  },
  {
    quote:
      "A warm, calm place to pause in the middle of a busy day. You can taste the care in every cup. I always leave a little happier.",
    name: "Nour Trabelsi",
    role: "A happy neighborhood regular",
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
            Kind words from our table
          </p>
          <h2 className="section-title" id="reviews-title">
            Our coffee perfection <em>feedback.</em>
          </h2>
          <p className="section-intro">
            It means the world when you make us part of your day.
          </p>
          <div aria-label="5 out of 5 stars" className="review-stars">
            ★★★★★ <span>5.0 from our lovely locals</span>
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
              aria-label="Previous review"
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
              aria-label="Next review"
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
