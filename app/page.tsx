import { client } from "@/sanity/lib/client";
import type { SanityImageSource } from "@sanity/image-url";
import { cacheLife } from "next/cache";
import { SiteHeader } from "./components/site-header";
import { Hero, MorningBanner, StorySection } from "./components/editorial-sections";
import { MenuSection } from "./components/menu-section";
import { Testimonials } from "./components/testimonials";
import { WhyUs } from "./components/why-us";
import { SiteFooter } from "./components/site-footer";



export type MenuItem = {
  _id: string;
  name: string;
  category: string;
  price: number;
  description?: string;
  available?: boolean;
  image?: SanityImageSource | null;
};

const menuItemsQuery = `*[_type == "menuItem"] | order(category asc, name asc) {
  _id,
  name,
  category,
  price,
  description,
  available,
  image
}`;

async function getMenuItems() {
  "use cache";
  cacheLife("minutes");
  return client.fetch<MenuItem[]>(menuItemsQuery);
}

export default async function Home() {
  const menuItems = await getMenuItems();

  return (
    <div className="coffee-site">
      <SiteHeader />
      <main>
        <Hero />
        <StorySection />
        <MenuSection items={menuItems} />
        <WhyUs />
        <MorningBanner />
        <Testimonials />
      </main>
      <SiteFooter />
    </div>
  );
}
