import { createFileRoute } from "@tanstack/react-router";
import { PostcardSite } from "@/designs/postcard";
import postcardCss from "@/designs/postcard/postcard.css?url";

export const Route = createFileRoute("/designs/postcard")({
  head: () => ({
    meta: [
      { title: "Postcard — classic holidays to real places, personally planned | webdev.aifundi.io sample site" },
      {
        name: "description",
        content:
          "Postcard is a classic travel site built like a stack of film prints and postcards: a rack of places by month, cards that turn over, live supplier packages, a plan-by-postcard planner and an AI concierge. A webdev.aifundi.io sample design.",
      },
      { property: "og:title", content: "Postcard — a webdev.aifundi.io sample travel site" },
    ],
    links: [
      { rel: "stylesheet", href: postcardCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Courier+Prime:wght@400;700&family=Hepta+Slab:wght@400..800&family=Nanum+Pen+Script&display=swap",
      },
      { rel: "preload", as: "image", href: "/images/postcard/film/hero.webp" },
    ],
  }),
  component: PostcardSite,
});
