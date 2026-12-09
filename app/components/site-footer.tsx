import Image from "next/image";
import { Icon } from "./coffee-icon";
import { HomeLink } from "./home-link";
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
          <HomeLink ariaLabel="Accueil Best Coffee" className="brand brand--footer">
            <Image
              alt="Best Coffee"
              className="h-[72px] w-[72px] shrink-0 rounded-full object-contain"
              height={72}
              src="/images/logo-footer.png"
              width={72}
            />
            <span className="brand-copy">
              <span className="brand-name">Best Coffee</span>
              <span className="brand-caption">Un café, un peu de douceur</span>
            </span>
          </HomeLink>
          <p>
            Le bon café rassemble. Nous sommes là pour les petits moments, les
            longues conversations et tout ce qui se trouve entre les deux.
          </p>
          <div className="social-links">
          {/*  <a aria-label="Instagram" href="https://www.instagram.com/" rel="noreferrer" target="_blank">
              <Icon name="instagram" />
            </a> */}
            <a aria-label="Facebook" href="https://www.facebook.com/profile.php?id=100064075023812&locale=fy_NL" rel="noreferrer" target="_blank">
              <Icon name="facebook" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h2>À découvrir</h2>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.href}>
                {link.href === "#home" ? (
                  <HomeLink>{link.label}</HomeLink>
                ) : (
                  <a href={link.href}>{link.label}</a>
                )}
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
                href="https://www.google.com/maps/place/Sousse/@35.8283346,10.6180544,13z/data=!3m1!4b1!4m6!3m5!1s0x130275759ac9d10d:0x698e3915682cef7d!8m2!3d35.8245029!4d10.634584!16zL20vMDN5djZy?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D"
                rel="noreferrer"
                target="_blank"
              >
                La Marsa, Tunis, Tunisie
              </a>
            </li>
            <li>
              <Icon name="clock" />
              <span>Tous les jours, de 8 h à 0 h</span>
            </li>
            {/*
            <li>
              <Icon name="mail" />
              <a href="mailto:hello@bestcoffee.tn">hello@bestcoffee.tn</a>
            </li>
            */}

          </ul>
        </div>
      </div>

      <div className="footer-bottom page-width">
        <span>© Best Coffee. Préparé avec soin.</span>
        <HomeLink>
          Retour en haut <Icon name="arrow" />
        </HomeLink>
      </div>
    </footer>
  );
}
