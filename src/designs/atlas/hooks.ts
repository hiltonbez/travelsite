// Hooks and helpers the Atlas pages share: "is this slide on screen" (things count, draw and run only while their
// slide is showing, and start again each time it arrives) and opening the assistant.
import { useEffect, useState } from "react";
import { useSlide } from "@/site-kit/deck";
import { CHAT_EVENT } from "@/designs/atlas/theme";

export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while this element's slide is the one on screen (after a short beat, so it starts as the slide lands). */
export function useOnStage(delay = 450) {
  const { active } = useSlide();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!active) { setOn(false); return; }
    const t = window.setTimeout(() => setOn(true), reducedMotion() ? 0 : delay);
    return () => clearTimeout(t);
  }, [active, delay]);
  return on;
}

/** Opens the assistant (chat.tsx) from anywhere on the page. */
export const openChat = () => window.dispatchEvent(new Event(CHAT_EVENT));
