import { createFileRoute } from "@tanstack/react-router";
import { MeridianSite } from "@/designs/meridian";
import meridianCss from "@/designs/meridian/meridian.css?url";

export const Route = createFileRoute("/designs/meridian")({
  head: () => ({
    meta: [
      { title: "Meridian Travel Bureau — the long way round, personally planned | webdev.aifundi.io sample site" },
      {
        name: "description",
        content:
          "Meridian is a travel bureau told through an original series of hand-painted travel posters: seasonal destinations, featured journeys, live supplier packages, a planner and an AI concierge. A webdev.aifundi.io sample design.",
      },
      { property: "og:title", content: "Meridian — a webdev.aifundi.io sample travel site" },
    ],
    links: [
      { rel: "stylesheet", href: meridianCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Gloock&family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&display=swap",
      },
      { rel: "preload", as: "image", href: "/images/meridian/poster/hero.webp" },
    ],
  }),
  component: MeridianSite,
});
