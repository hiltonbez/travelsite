// The Offscript hero's festival scene: a short film of friends dancing in a festival crowd, with confetti falling in
// front (canvas). It only runs while the hero is on screen, and stays a still photograph for visitors who ask for
// reduced motion. Nothing strobes.
import { useEffect, useRef, useState } from "react";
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

/** The small WebM first; the MP4 is for browsers that can't play it. */
const CLIPS = [["/videos/offscript-party.webm", "video/webm"], ["/videos/offscript-party.mp4", "video/mp4"]] as const;
const STILL = "/images/offscript/party-crowd.webp";
const FADE = 0.7; // seconds one play of the clip overlaps the next

/** The clip is a few seconds long and doesn't end where it starts, so two players take turns and cross-fade: the
 *  join shows as a soft dissolve instead of a jump. The still sits underneath until the video plays, and stays for
 *  visitors who ask for reduced motion or data saving. */
function Film({ active }: { active: boolean }) {
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState<0 | 1 | null>(null);
  useEffect(() => {
    const v = [a.current, b.current] as const;
    if (!v[0] || !v[1]) return;
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!active || saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let now: 0 | 1 = 0;
    let handing = false;
    let gone = false;
    const start = (n: 0 | 1) => {
      const el = v[n]!;
      el.muted = true; // React doesn't write the attribute, and browsers only autoplay muted video
      el.currentTime = 0;
      return el.play().then(() => {
        if (gone) return el.pause();
        now = n;
        setOn(n);
      }).catch(() => {}).finally(() => { handing = false; });
    };
    const watch = window.setInterval(() => {
      const el = v[now]!;
      if (!handing && el.duration && el.currentTime > el.duration - FADE) {
        handing = true;
        void start(now ? 0 : 1);
      }
    }, 80);
    void start(0);
    return () => {
      gone = true;
      clearInterval(watch);
      v.forEach((el) => el!.pause());
    };
  }, [active]);
  return (
    <>
      {([a, b] as const).map((r, i) => (
        <video key={i} ref={r} className={on === i ? "is-on" : ""} muted playsInline preload={i ? "metadata" : "auto"} aria-hidden="true" tabIndex={-1}>
          {CLIPS.map(([src, type]) => <source key={src} src={src} type={type} />)}
        </video>
      ))}
    </>
  );
}

export function PartyScene() {
  const { active } = useSlide();
  return (
    <div className="os-hero-bg os-party">
      <div className="os-party-pic">
        <img src={STILL} alt="Friends dancing and laughing in a festival crowd at dusk, one on another's shoulders with her arms wide" />
        <Film active={active} />
      </div>
      <Confetti active={active} />
    </div>
  );
}
