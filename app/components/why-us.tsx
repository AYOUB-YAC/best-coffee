import { Icon } from "./coffee-icon";

const features = [
  {
    icon: "bean",
    title: "Des grains d’exception",
    text: "Choisis auprès de producteurs aussi passionnés que nous.",
  },
  {
    icon: "leaf",
    title: "Une qualité remarquable",
    text: "De beaux produits, sélectionnés avec soin jusqu’à votre tasse.",
  },
  {
    icon: "spark",
    title: "Un savoir-faire unique",
    text: "Le geste juste transforme votre café quotidien en rituel.",
  },
  {
    icon: "wallet",
    title: "Des prix tout doux",
    text: "De bons cafés et de délicieuses douceurs, sans chichi.",
  },
] as const;

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="why-section" id="why-us">
      <div className="page-width">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Le meilleur, chaque jour
          </p>
          <h2 className="section-title" id="why-title">
            Qu’est-ce qui nous <em>rend uniques ?</em>
          </h2>
          <p className="section-intro">
            Le café ne fait pas tout. Nous soignons chaque détail pour que vous
            vous sentiez comme chez vous.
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
            Venez nous dire bonjour <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}
