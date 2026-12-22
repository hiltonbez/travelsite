import { createFileRoute } from "@tanstack/react-router";
import { SolazoSite } from "@/designs/solazo";
import solazoCss from "@/designs/solazo/solazo.css?url";

const description =
  "Solazo: group party trips for 18 to 30s. Ibiza, Barcelona, Hvar, the Algarve, Lisbon and the Greek islands, with day-to-night itineraries and all-in prices in Rand.";

export const Route = createFileRoute("/designs/solazo")({
  head: () => ({
    meta: [
      { title: "Solazo — party trips for 18–30s · AiFundi web design" },
      { name: "description", content: description },
      { property: "og:title", content: "Solazo — a youth party-trip website by AiFundi" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: solazoCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Shrikhand&family=Unbounded:wght@500;700;900&display=swap",
      },
    ],
  }),
  component: SolazoSite,
});
