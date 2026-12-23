// The Offscript hero's festival scene: one original colour photograph brought to life with moving stage lights, a
// glow and a gentle bounce on the beat, and confetti falling in front (canvas). It only runs while the hero is on
// screen, and stands still for visitors who ask for reduced motion. The lights sweep and swell; nothing strobes.
import { useEffect, useRef } from "react";
import { useSlide } from "@/site-kit/deck";

const COLOURS = ["#FF6B1A", "#FF2E88", "#FFC53D", "#8B5CFF", "#2ED9C3", "#EFECE4"];
type Bit = { x: number; y: number; w: number; h: number; vy: number; sway: number; turn: number; spin: number; c: string };

function Confetti({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g || !active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let W = 0, H = 0, f = 0, last = performance.now();
    const size = () => {
      const r = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * r;
      cv.height = H * r;
      g.setTransform(r, 0, 0, r, 0, 0);
    };
    size();
    const make = (y: number): Bit => {
      const near = Math.random() < 0.16; // a few big pieces close to the camera
      const s = near ? 13 + Math.random() * 12 : 4 + Math.random() * 6;
      return { x: Math.random() * W, y, w: s, h: s * 0.55, vy: (near ? 120 : 45) + Math.random() * 55, sway: Math.random() * 6.3, turn: Math.random() * 6.3, spin: 1.5 + Math.random() * 4, c: COLOURS[Math.floor(Math.random() * COLOURS.length)]! };
    };
    const bits = Array.from({ length: W < 860 ? 55 : 120 }, () => make(Math.random() * H));
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      g.clearRect(0, 0, W, H);
      bits.forEach((b, i) => {
        b.y += b.vy * dt;
        b.x += Math.sin(t / 900 + b.sway) * 32 * dt;
        b.turn += b.spin * dt;
        if (b.y > H + 30) bits[i] = make(-30);
        g.save();
        g.translate(b.x, b.y);
        g.rotate(b.turn * 0.6);
        g.scale(1, Math.cos(b.turn)); // tumbling paper
        g.fillStyle = b.c;
        g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        g.restore();
      });
      f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(f);
      removeEventListener("resize", size);
    };
  }, [active]);
  return <canvas ref={ref} className="os-party-confetti" />;
}

export function PartyScene() {
  const { active } = useSlide();
  return (
    <div className="os-hero-bg os-party">
      <div className="os-party-pic">
        <img src="/images/offscript/party-crowd.webp" alt="Friends dancing and laughing in a festival crowd at dusk, one on another's shoulders with her arms wide" />
        <div className="os-party-lights" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ ["--n" as string]: i }} />)}
        </div>
        <div className="os-party-glow" aria-hidden="true" />
      </div>
      <Confetti active={active} />
    </div>
  );
}
