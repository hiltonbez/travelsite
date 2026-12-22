import { createFileRoute } from "@tanstack/react-router";
import { WildlingsSite } from "@/designs/wildlings";
import wildlingsCss from "@/designs/wildlings/wildlings.css?url";

const description =
  "Wildlings: family safaris and wild places. What children love at every age, malaria-free reserves, an expedition-card planner and a sightings log for the explorers.";

export const Route = createFileRoute("/designs/wildlings")({
  head: () => ({
    meta: [
      { title: "Wildlings — family safaris & wild places · AiFundi web design" },
      { name: "description", content: description },
      { property: "og:title", content: "Wildlings — a family safari website by AiFundi" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: wildlingsCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600&family=Young+Serif&display=swap",
      },
    ],
  }),
  component: WildlingsSite,
});
