"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { formatTndPrice } from "@/lib/format-tnd-price";
import {
  MENU_CATEGORY_OPTIONS,
  type LegacyMenuCategory,
  type MenuCategory,
} from "@/lib/menu-categories";
import { urlFor } from "@/sanity/lib/image";
import type { MenuItem } from "../page";
import { Icon } from "./coffee-icon";

const categories = [
  { label: "Tout", value: "all" },
  ...MENU_CATEGORY_OPTIONS,
] as const;

const categoryLabels = new Map<string, string>(
  [
    ...MENU_CATEGORY_OPTIONS.map(({ label, value }) => [value, label] as const),
    ["hot-coffee", "Cafés chauds"],
    ["iced-coffee", "Cafés glacés"],
    ["tea", "Thés & matcha"],
    ["bakery", "Pâtisseries"],
  ],
);
const pastryCategories = new Set<MenuCategory | LegacyMenuCategory>([
  "petit-dejeuner",
  "viennoiserie",
  "pancake",
  "bakery",
]);

function MenuItemCard({ item }: { item: MenuItem }) {
  const imageUrl = item.image
    ? urlFor(item.image).width(720).height(540).fit("crop").url()
    : null;
  const categoryLabel = categoryLabels.get(item.category) ?? "À découvrir";
  const isPastry = pastryCategories.has(item.category);

  return (
    <article
      className={`menu-card${item.available === false ? " menu-card--sold-out" : ""}`}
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
            <Icon name={isPastry ? "spark" : "coffee"} />
          </div>
        )}
        <span className="menu-category">{categoryLabel}</span>
        {item.available === false && (
          <span className="sold-out-badge">Épuisé</span>
        )}
      </div>
      <div className="menu-card-content">
        <div className="menu-card-title-row">
          <h3>{item.name}</h3>
          <p className="menu-price">
            {typeof item.price === "number" && Number.isFinite(item.price)
              ? formatTndPrice(item.price)
              : "Prix indisponible"}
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
}

export function MenuSection({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">(
    "all",
  );
  const [showAll, setShowAll] = useState(false);
  const filteredItems = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((item) => item.category === activeCategory),
    [activeCategory, items],
  );
  const displayedItems =
    activeCategory === "all" && !showAll
      ? filteredItems.slice(0, 6)
      : filteredItems;
  const isCrepeView = activeCategory === "all" || activeCategory === "crepes";
  const crepeItems = isCrepeView
    ? displayedItems.filter((item) => item.category === "crepes")
    : [];
  const otherItems = isCrepeView
    ? displayedItems.filter((item) => item.category !== "crepes")
    : displayedItems;
  const crepeGroups = [
    {
      label: "Sucrées",
      items: crepeItems.filter((item) => item.crepeSubcategory === "sucre"),
    },
    {
      label: "Salées",
      items: crepeItems.filter((item) => item.crepeSubcategory === "salee"),
    },
    {
      label: "Type à préciser",
      items: crepeItems.filter(
        (item) =>
          item.crepeSubcategory !== "sucre" &&
          item.crepeSubcategory !== "salee",
      ),
    },
  ];
  const hasVisibleItems = otherItems.length > 0 || crepeItems.length > 0;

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
              className={`category-tab select-none min-h-[44px]${activeCategory === category.value ? " category-tab--active" : ""}`}
              key={category.value}
              onClick={() => {
                setActiveCategory(category.value);
                setShowAll(false);
              }}
              type="button"
            >
              {category.label}
            </button>
          ))}
        </div>

        {hasVisibleItems ? (
          <>
            {otherItems.length > 0 && (
              <div className="menu-grid">
                {otherItems.map((item) => (
                  <MenuItemCard item={item} key={item._id} />
                ))}
              </div>
            )}
            {crepeGroups.map(
              (group) =>
                group.items.length > 0 && (
                  <section
                    aria-label={`Crêpes ${group.label.toLowerCase()}`}
                    className="menu-subcategory"
                    key={group.label}
                  >
                    <h3 className="menu-subcategory-title">{group.label}</h3>
                    <div className="menu-grid">
                      {group.items.map((item) => (
                        <MenuItemCard item={item} key={item._id} />
                      ))}
                    </div>
                  </section>
                ),
            )}
            {activeCategory === "all" &&
              !showAll &&
              filteredItems.length > 6 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: 24,
                  }}
                >
                  <button
                    className="button"
                    onClick={() => setShowAll(true)}
                    type="button"
                  >
                    Voir tout
                  </button>
                </div>
              )}
          </>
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
                onClick={() => {
                  setActiveCategory("all");
                  setShowAll(false);
                }}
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
