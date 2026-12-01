import { Icon } from "./coffee-icon";
import { NewsletterForm } from "./newsletter-form";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Our menu", href: "#menu" },
  { label: "Our story", href: "#story" },
  { label: "Why us", href: "#why-us" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="newsletter">
        <div className="newsletter-inner page-width">
          <div className="newsletter-copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-line" />
              A good thing in your inbox
            </p>
            <h2>
              Subscribe for the <em>latest news.</em>
            </h2>
            <p>Fresh brews, little treats, and notes from our coffee corner.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="footer-main page-width">
        <div className="footer-brand-column">
          <a aria-label="Best Coffee home" className="brand brand--footer" href="#home">
            <span className="brand-mark">
              <Icon name="coffee" />
            </span>
            <span className="brand-copy">
              <span className="brand-name">Best Coffee</span>
              <span className="brand-caption">A little cup of lovely</span>
            </span>
          </a>
          <p>
            Good coffee brings people together. We’re here for the little
            moments, the long conversations, and everything in between.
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
          <h2>Explore</h2>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h2>Come by</h2>
          <ul className="footer-contact-list">
            <li>
              <Icon name="pin" />
              <span>La Marsa, Tunis, Tunisia</span>
            </li>
            <li>
              <Icon name="clock" />
              <span>Every day, 8:00 – 20:00</span>
            </li>
            <li>
              <Icon name="mail" />
              <a href="mailto:hello@bestcoffee.tn">hello@bestcoffee.tn</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom page-width">
        <span>© Best Coffee. Made with care.</span>
        <a href="#home">
          Back to the top <Icon name="arrow" />
        </a>
      </div>
    </footer>
  );
}
