"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import type { MenuItem } from "../page";
import { Icon } from "./coffee-icon";

const categories = [
  { label: "All", value: "all" },
  { label: "Hot Coffee", value: "hot-coffee" },
  { label: "Iced Coffee", value: "iced-coffee" },
  { label: "Tea & Matcha", value: "tea" },
  { label: "Bakery & Pastries", value: "bakery" },
] as const;

const categoryLabels: Record<string, string> = {
  "hot-coffee": "Hot coffee",
  "iced-coffee": "Iced coffee",
  tea: "Tea & matcha",
  bakery: "Bakery & pastries",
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
              Made for your moment
            </p>
            <h2 className="section-title" id="menu-title">
              Coffee, with a little <em>more heart.</em>
            </h2>
          </div>
          <p className="section-intro">
            From your first sip to your last crumb, find something good to
            brighten your day.
          </p>
        </div>

        <div aria-label="Filter menu by category" className="category-tabs" role="tablist">
          {categories.map((category) => (
            <button
              aria-selected={activeCategory === category.value}
              className={`category-tab${activeCategory === category.value ? " category-tab--active" : ""}`}
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              role="tab"
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        {filteredItems.length > 0 ? (
          <div className="menu-grid">
            {filteredItems.map((item, index) => {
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
                        priority={index < 4}
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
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
                      {categoryLabels[item.category] ?? "From our menu"}
                    </span>
                    {item.available === false && (
                      <span className="sold-out-badge">Sold out</span>
                    )}
                  </div>
                  <div className="menu-card-content">
                    <div className="menu-card-title-row">
                      <h3>{item.name}</h3>
                      <p className="menu-price">
                        {new Intl.NumberFormat("en-TN", {
                          maximumFractionDigits: 2,
                        }).format(item.price)}
                        <span> DT</span>
                      </p>
                    </div>
                    <p className="menu-description">
                      {item.description || "A little something lovely, made fresh for you."}
                    </p>
                    <div className="menu-card-foot">
                      <span className="menu-card-dot" />
                      {item.available === false ? "Back soon" : "Made with care"}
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
            <h3>{items.length === 0 ? "Good things are brewing." : "Nothing in this batch just yet."}</h3>
            <p>
              {items.length === 0
                ? "Our menu is being prepared. Please check back soon for something delicious."
                : "Try another category to find your next favorite."}
            </p>
            {items.length > 0 && (
              <button
                className="text-link menu-reset"
                onClick={() => setActiveCategory("all")}
                type="button"
              >
                See everything <Icon name="arrow" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
