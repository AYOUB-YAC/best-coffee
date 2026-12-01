import { Icon } from "./coffee-icon";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section">
      <div aria-hidden="true" className="hero-grain" />
      <div className="hero-inner page-width">
        <div className="hero-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-line" />
            A better kind of coffee break
          </p>
          <h1 id="hero-title">
            Find your
            <br />
            <span>happy place</span>
            <br />
            in every cup.
          </h1>
          <p className="hero-description">
            Beautifully made coffee, thoughtfully sourced, and always served
            with a little extra warmth.
          </p>
          <div className="hero-actions">
            <a className="button" href="#menu">
              Discover our menu <Icon name="arrow" />
            </a>
            <span className="hero-note">
              <span className="hero-note-stars">★★★★★</span>
              <span>Loved locally, brewed daily</span>
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="hero-art">
          <span className="hero-art-orbit hero-art-orbit--one" />
          <span className="hero-art-orbit hero-art-orbit--two" />
          <span className="hero-art-caption">your daily ritual</span>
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
      <a aria-label="Scroll to our story" className="hero-scroll" href="#story">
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
            Our little story
          </p>
          <h2 className="section-title" id="story-title">
            Discover the
            <br />
            <em>best coffee</em>
            <br />
            in your day.
          </h2>
          <p className="story-text">
            We believe a truly good cup can turn an ordinary moment into
            something special. That’s why we seek out exceptional beans, roast
            them with care, and make every drink like it’s for a friend.
          </p>
          <p className="story-signature">Good coffee. Good company. Always.</p>
          <a className="text-link" href="#why-us">
            A little more about us <Icon name="arrow" />
          </a>
        </div>

        <div aria-label="A freshly prepared cup of coffee" className="story-art" role="img">
          <span aria-hidden="true" className="story-art-sun" />
          <span aria-hidden="true" className="story-art-label">
            made with <em>heart</em>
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
            <span>BREWED WITH LOVE</span>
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
            Make room for a little joy
          </p>
          <h2 id="morning-title">
            Get a chance to have an
            <br />
            <em>amazing morning.</em>
          </h2>
          <p>
            Your favorite coffee is waiting. Come by, slow down, and let us make
            your morning.
          </p>
          <a className="button" href="#menu">
            Find your new favorite <Icon name="arrow" />
          </a>
        </div>
        <div aria-hidden="true" className="morning-art">
          <span className="morning-art-sun" />
          <span className="morning-art-caption">slow mornings</span>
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
