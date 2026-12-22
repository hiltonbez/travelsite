import { createFileRoute } from "@tanstack/react-router";
import { MeridianSite } from "@/designs/meridian";
import meridianCss from "@/designs/meridian/meridian.css?url";

export const Route = createFileRoute("/designs/meridian")({
  head: () => ({
    meta: [
      { title: "Meridian — unhurried journeys, personally planned | webdev.aifundi.io sample site" },
      {
        name: "description",
        content:
          "Meridian is a warm, editorial travel journal site: seasonal destinations, featured journeys, live supplier packages, a planner and an AI concierge. A webdev.aifundi.io sample design.",
      },
      { property: "og:title", content: "Meridian — a webdev.aifundi.io sample travel site" },
    ],
    links: [
      { rel: "stylesheet", href: meridianCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://images.unsplash.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..500,0..100;1,9..144,300..500,0..100&family=Manrope:wght@400;500;600&display=swap",
      },
      { rel: "preload", as: "image", href: "/images/studio/meridian-editorial.webp" },
    ],
  }),
  component: MeridianSite,
});
