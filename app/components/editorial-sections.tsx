import Image from "next/image";
import storyCoffeeImage from "../../public/images/story-coffee.webp";
import { Icon } from "./coffee-icon";
import { RevealOnScroll } from "./reveal-on-scroll";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section">
      <div aria-hidden="true" className="hero-photo">
        <Image
          alt=""
          className="hero-photo-image"
          fill
          priority
          quality={85}
          sizes="(max-width: 760px) 100vw, 68vw"
          src="/images/hero-coffee.webp"
        />
      </div>
      <div aria-hidden="true" className="hero-grain" />
      <div className="hero-inner page-width">
        <RevealOnScroll className="hero-copy">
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
        </RevealOnScroll>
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
        <RevealOnScroll className="story-copy">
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
        </RevealOnScroll>

        <RevealOnScroll className="story-photo-reveal">
          <div className="story-art">
            <Image
              alt="Une tasse de café fraîchement préparée"
              className="story-photo-image"
              fill
              quality={85}
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1050px) 45vw, 560px"
              src={storyCoffeeImage}
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export function MorningBanner() {
  return (
    <section aria-labelledby="morning-title" className="morning-section">
      <div className="morning-banner page-width">
        <RevealOnScroll className="morning-photo">
          <Image
            alt=""
            className="morning-photo-image"
            fill
            quality={85}
            sizes="(max-width: 760px) 100vw, 55vw"
            src="/images/morning-banner.webp"
          />
        </RevealOnScroll>
        <RevealOnScroll className="morning-copy">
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
        </RevealOnScroll>
      </div>
    </section>
  );
}
