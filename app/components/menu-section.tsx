"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import type { MenuItem } from "../page";
import { Icon } from "./coffee-icon";

const categories = [
  { label: "Tout", value: "all" },
  { label: "Cafés chauds", value: "hot-coffee" },
  { label: "Cafés glacés", value: "iced-coffee" },
  { label: "Boissons fraîches", value: "boissons-fraiches" },
  { label: "Thés & matcha", value: "tea" },
  { label: "Pâtisseries", value: "bakery" },
] as const;

const categoryLabels: Record<string, string> = {
  "hot-coffee": "Cafés chauds",
  "iced-coffee": "Cafés glacés",
  "boissons-fraiches": "Boissons fraîches",
  tea: "Thés & matcha",
  bakery: "Pâtisseries",
};

export function MenuSection({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const filteredItems = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((item) => item.category === activeCategory),
    [activeCategory, items],
  );

  return (
    <section aria-labelledby="menu-title" className="menu-section" id="menu">
      <div className="page-width">
        <div className="section-heading menu-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Pour accompagner vos moments
            </p>
            <h2 className="section-title" id="menu-title">
              Du café, avec <em>encore plus de cœur.</em>
            </h2>
          </div>
          <p className="section-intro">
            De la première gorgée à la dernière bouchée, trouvez de quoi
            égayer votre journée.
          </p>
        </div>

        <div aria-label="Filtrer la carte par catégorie" className="category-tabs">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category.value}
              className={`category-tab${activeCategory === category.value ? " category-tab--active" : ""}`}
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        {filteredItems.length > 0 ? (
          <div className="menu-grid">
            {filteredItems.map((item) => {
              const imageUrl = item.image
                ? urlFor(item.image).width(720).height(540).fit("crop").url()
                : null;

              return (
                <article
                  className={`menu-card${item.available === false ? " menu-card--sold-out" : ""}`}
                  key={item._id}
                >
                  <div className="menu-card-image">
                    {imageUrl ? (
                      <Image
                        alt={item.name}
                        className="menu-item-photo"
                        fill
                        loading="lazy"
                        sizes="(max-width: 420px) 84px, (max-width: 760px) 96px, (max-width: 1050px) calc((100vw - 84px) / 2), (max-width: 1224px) calc((100vw - 100px) / 3), 375px"
                        src={imageUrl}
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`menu-image-placeholder menu-image-placeholder--${item.category}`}
                      >
                        <Icon name={item.category === "bakery" ? "spark" : "coffee"} />
                      </div>
                    )}
                    <span className="menu-category">
                      {categoryLabels[item.category] ?? "À découvrir"}
                    </span>
                    {item.available === false && (
                      <span className="sold-out-badge">Épuisé</span>
                    )}
                  </div>
                  <div className="menu-card-content">
                    <div className="menu-card-title-row">
                      <h3>{item.name}</h3>
                      <p className="menu-price">
                        {new Intl.NumberFormat("fr-TN", {
                          maximumFractionDigits: 2,
                        }).format(item.price)}
                        <span> DT</span>
                      </p>
                    </div>
                    <p className="menu-description">
                      {item.description || "Une petite douceur préparée avec soin."}
                    </p>
                    <div className="menu-card-foot">
                      <span className="menu-card-dot" />
                      {item.available === false ? "De retour bientôt" : "Préparé avec soin"}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="menu-empty">
            <span className="menu-empty-icon">
              <Icon name="coffee" />
            </span>
            <h3>{items.length === 0 ? "De bonnes choses se préparent." : "Rien dans cette catégorie pour le moment."}</h3>
            <p>
              {items.length === 0
                ? "Notre carte se prépare. Revenez bientôt découvrir de nouvelles gourmandises."
                : "Choisissez une autre catégorie pour trouver votre prochain favori."}
            </p>
            {items.length > 0 && (
              <button
                className="text-link menu-reset"
                onClick={() => setActiveCategory("all")}
                type="button"
              >
                Voir toute la carte <Icon name="arrow" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
