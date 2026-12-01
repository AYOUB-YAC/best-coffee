import { Icon } from "./coffee-icon";

const features = [
  {
    icon: "bean",
    title: "Supreme beans",
    text: "Thoughtfully sourced from people who care as much as we do.",
  },
  {
    icon: "leaf",
    title: "High quality",
    text: "Beautiful ingredients, handled with care from farm to cup.",
  },
  {
    icon: "spark",
    title: "Extraordinary",
    text: "A little extra craft turns your everyday coffee into a ritual.",
  },
  {
    icon: "wallet",
    title: "Fairly priced",
    text: "Lovely coffee and delicious treats, without the fuss.",
  },
] as const;

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="why-section" id="why-us">
      <div className="page-width">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            The best bits, every day
          </p>
          <h2 className="section-title" id="why-title">
            Why are we <em>different?</em>
          </h2>
          <p className="section-intro">
            It’s not just the coffee. It’s everything that goes into making you
            feel right at home.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <span className={`feature-number feature-number--${index + 1}`}>
                0{index + 1}
              </span>
              <div className="feature-icon">
                <Icon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
        <div className="why-cta-wrap">
          <a className="button" href="#contact">
            Come say hello <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
