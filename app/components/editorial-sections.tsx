import { Icon } from "./coffee-icon";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section">
      <div aria-hidden="true" className="hero-grain" />
      <div className="hero-inner page-width">
        <div className="hero-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            Une pause café comme on les aime
          </p>
          <h1 id="hero-title">
            Trouvez votre
            <br />
            <span>petit bonheur</span>
            <br />
            dans chaque tasse.
          </h1>
          <p className="hero-description">
            Des cafés préparés avec soin, des grains choisis avec goût et
            toujours servis avec le sourire.
          </p>
          <div className="hero-actions">
            <a className="button" href="#menu">
              Découvrez notre carte <Icon name="arrow" />
            </a>
            <span className="hero-note">
              <span className="hero-note-stars">★★★★★</span>
              <span>Apprécié ici, préparé chaque jour</span>
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="hero-art">
          <span className="hero-art-orbit hero-art-orbit--one" />
          <span className="hero-art-orbit hero-art-orbit--two" />
          <span className="hero-art-caption">votre rituel du jour</span>
          <div className="hero-cup-shadow" />
          <div className="hero-cup">
            <span className="hero-cup-latte" />
            <span className="hero-cup-logo">B</span>
            <span className="hero-cup-handle" />
          </div>
          <div className="hero-saucer" />
          <div className="hero-bean hero-bean--one" />
          <div className="hero-bean hero-bean--two" />
          <div className="hero-bean hero-bean--three" />
          <div className="hero-steam hero-steam--one" />
          <div className="hero-steam hero-steam--two" />
        </div>
      </div>
      <a aria-label="Découvrir notre histoire" className="hero-scroll" href="#story">
        <span />
      </a>
      <span aria-hidden="true" className="hero-bottom-shape" />
    </section>
  );
}

export function StorySection() {
  return (
    <section aria-labelledby="story-title" className="story-section" id="story">
      <div className="story-inner page-width">
        <div className="story-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Notre histoire
          </p>
          <h2 className="section-title" id="story-title">
            Découvrez le
            <br />
            <em>meilleur café</em>
            <br />
            de votre journée.
          </h2>
          <p className="story-text">
            Nous croyons qu’une bonne tasse peut transformer un moment
            ordinaire en
            quelque chose de spécial. C’est pourquoi nous choisissons
            d’excellents grains, les torréfions avec soin et préparons chaque
            boisson comme pour un ami.
          </p>
          <p className="story-signature">Du bon café. De bons moments. Tout simplement.</p>
          <a className="text-link" href="#why-us">
            En savoir plus sur nous <Icon name="arrow" />
          </a>
        </div>

        <div aria-label="Une tasse de café fraîchement préparée" className="story-art" role="img">
          <span aria-hidden="true" className="story-art-sun" />
          <span aria-hidden="true" className="story-art-label">
            préparé avec <em>cœur</em>
          </span>
          <div aria-hidden="true" className="story-bean story-bean--one" />
          <div aria-hidden="true" className="story-bean story-bean--two" />
          <div aria-hidden="true" className="story-bean story-bean--three" />
          <div aria-hidden="true" className="story-bean story-bean--four" />
          <div aria-hidden="true" className="story-bean story-bean--five" />
          <div aria-hidden="true" className="story-cup-shadow" />
          <div aria-hidden="true" className="story-cup">
            <span className="story-cup-coffee" />
            <span className="story-cup-handle" />
            <span className="story-cup-mark">BC</span>
          </div>
          <div aria-hidden="true" className="story-saucer" />
          <span aria-hidden="true" className="story-art-stamp">
            <span>EST.</span>
            <strong>2024</strong>
            <span>PRÉPARÉ AVEC AMOUR</span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function MorningBanner() {
  return (
    <section aria-labelledby="morning-title" className="morning-banner">
      <div aria-hidden="true" className="morning-banner-glow" />
      <div className="morning-inner page-width">
        <div className="morning-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            Faites place aux petits plaisirs
          </p>
          <h2 id="morning-title">
            Offrez-vous un
            <br />
            <em>réveil tout en douceur.</em>
          </h2>
          <p>
            Votre café préféré vous attend. Passez nous voir, prenez votre
            temps et commencez la journée du bon pied.
          </p>
          <a className="button" href="#menu">
            Trouvez votre nouveau favori <Icon name="arrow" />
          </a>
        </div>
        <div aria-hidden="true" className="morning-art">
          <span className="morning-art-sun" />
          <span className="morning-art-caption">matins tranquilles</span>
          <span className="morning-art-bean morning-art-bean--one" />
          <span className="morning-art-bean morning-art-bean--two" />
          <span className="morning-art-bean morning-art-bean--three" />
          <span className="morning-art-cup">
            <span className="morning-art-coffee" />
            <span className="morning-art-handle" />
            <span className="morning-art-logo">BC</span>
          </span>
          <span className="morning-art-saucer" />
        </div>
      </div>
    </section>
  );
}
