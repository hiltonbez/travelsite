import { createFileRoute } from "@tanstack/react-router";
import { PostcardSite } from "@/designs/postcard";
import postcardCss from "@/designs/postcard/postcard.css?url";

export const Route = createFileRoute("/designs/postcard")({
  head: () => ({
    meta: [
      { title: "Postcard — coastal holidays, personally planned | webdev.aifundi.io sample site" },
      {
        name: "description",
        content:
          "Postcard is a timeless coastal travel site: coasts by month, featured holidays, live supplier packages, a plan-by-postcard planner and an AI concierge. A webdev.aifundi.io sample design.",
      },
      { property: "og:title", content: "Postcard — a webdev.aifundi.io sample travel site" },
    ],
    links: [
      { rel: "stylesheet", href: postcardCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..500;1,6..96,400..500&family=Jost:wght@400;500&family=DM+Mono:wght@400&display=swap",
      },
      { rel: "preload", as: "image", href: "/images/studio/postcard-editorial.webp" },
    ],
  }),
  component: PostcardSite,
});
