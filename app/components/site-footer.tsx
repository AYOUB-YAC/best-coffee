import { Icon } from "./coffee-icon";
import { NewsletterForm } from "./newsletter-form";

const footerLinks = [
  { label: "Accueil", href: "#home" },
  { label: "Notre carte", href: "#menu" },
  { label: "Notre histoire", href: "#story" },
  { label: "Pourquoi nous ?", href: "#why-us" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="newsletter">
        <div className="newsletter-inner page-width">
          <div className="newsletter-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              Une bonne nouvelle dans votre boîte mail
            </p>
            <h2>
              Recevez <em>nos dernières nouvelles.</em>
            </h2>
            <p>Des nouveautés, des gourmandises et quelques mots de notre café.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="footer-main page-width">
        <div className="footer-brand-column">
          <a aria-label="Accueil Best Coffee" className="brand brand--footer" href="#home">
            <span className="brand-mark">
              <Icon name="coffee" />
            </span>
            <span className="brand-copy">
              <span className="brand-name">Best Coffee</span>
              <span className="brand-caption">Un café, un peu de douceur</span>
            </span>
          </a>
          <p>
            Le bon café rassemble. Nous sommes là pour les petits moments, les
            longues conversations et tout ce qui se trouve entre les deux.
          </p>
          <div className="social-links">
            <a aria-label="Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
              <Icon name="instagram" />
            </a>
            <a aria-label="Facebook" href="https://www.facebook.com/" rel="noreferrer" target="_blank">
              <Icon name="facebook" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h2>À découvrir</h2>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h2>Nous rendre visite</h2>
          <ul className="footer-contact-list">
            <li>
              <Icon name="pin" />
              <a
                href="https://maps.google.com/?q=La+Marsa%2C+Tunis%2C+Tunisie"
                rel="noreferrer"
                target="_blank"
              >
                La Marsa, Tunis, Tunisie
              </a>
            </li>
            <li>
              <Icon name="clock" />
              <span>Tous les jours, de 8 h à 20 h</span>
            </li>
            <li>
              <Icon name="mail" />
              <a href="mailto:hello@bestcoffee.tn">hello@bestcoffee.tn</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom page-width">
        <span>© Best Coffee. Préparé avec soin.</span>
        <a href="#home">
          Retour en haut <Icon name="arrow" />
        </a>
      </div>
    </footer>
  );
}
