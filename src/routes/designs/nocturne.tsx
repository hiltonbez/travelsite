import { createFileRoute } from "@tanstack/react-router";
import { NocturneSite } from "@/designs/nocturne";
import nocturneCss from "@/designs/nocturne/nocturne.css?url";

export const Route = createFileRoute("/designs/nocturne")({
  head: () => ({
    meta: [
      { title: "Nocturne — A cinematic private collection · AiFundi web design sample" },
      {
        name: "description",
        content:
          "Nocturne, a luxury travel website design by AiFundi: a low-lit, cinematic slide deck with a private collection reel, a safari told night by night, a private compass planner and a discreet AI concierge.",
      },
    ],
    links: [
      { rel: "stylesheet", href: nocturneCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: NocturneSite,
});
