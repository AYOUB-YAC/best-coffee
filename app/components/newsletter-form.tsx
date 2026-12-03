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
        Votre adresse e-mail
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
          placeholder="Votre adresse e-mail"
          required
          type="email"
        />
        <button
          aria-label={submitted ? "Inscription confirmée" : "S’inscrire à notre lettre d’information"}
          disabled={submitted}
          type="submit"
        >
          {submitted ? "Inscription confirmée" : "S’inscrire"}
          {!submitted && <Icon name="arrow" />}
        </button>
      </div>
      <p aria-live="polite" className="newsletter-note">
        {submitted
          ? "Merci pour votre inscription ! De jolies nouvelles arrivent bientôt."
          : "Un peu de douceur dans votre boîte mail. Pas de courriers indésirables."}
      </p>
    </form>
  );
}
