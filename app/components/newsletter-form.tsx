"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./coffee-icon";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubscribe}>
      <label className="visually-hidden" htmlFor="newsletter-email">
        Your email address
      </label>
      <div
        className={`newsletter-input-wrap${submitted ? " newsletter-input-wrap--success" : ""}`}
      >
        <Icon name={submitted ? "check" : "mail"} />
        <input
          autoComplete="email"
          disabled={submitted}
          id="newsletter-email"
          name="email"
          placeholder="Your email address"
          required
          type="email"
        />
        <button
          aria-label={submitted ? "You're on the list" : "Subscribe to our newsletter"}
          disabled={submitted}
          type="submit"
        >
          {submitted ? "You're on the list" : "Subscribe"}
          {!submitted && <Icon name="arrow" />}
        </button>
      </div>
      <p aria-live="polite" className="newsletter-note">
        {submitted
          ? "Thanks for your interest — lovely things are on their way."
          : "A little sunshine in your inbox. No spam, ever."}
      </p>
    </form>
  );
}
