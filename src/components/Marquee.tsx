import { useRef } from "react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

export default function Marquee({ items, tilt = 0, variant = "accent" }: { items: string[]; tilt?: number; variant?: "accent" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, () => {
    gsap.fromTo(".mq-track", { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 } });
    // skew with scroll velocity
    const skew = gsap.quickTo(".mq-track", "skewX", { duration: 0.4, ease: "power3" });
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", onUpdate: (s) => skew(gsap.utils.clamp(-12, 12, s.getVelocity() / -250)) } });
  });
  const row = [...items, ...items, ...items, ...items];
  return (
    <div ref={ref} className="relative py-10" style={{ transform: `rotate(${tilt}deg)` }}>
      <div className={`pause-hover overflow-hidden border-y py-5 ${variant === "accent" ? "border-transparent bg-accent text-[var(--accent-ink)]" : "border-line bg-bg2 text-fg"}`}>
        <div className="mq-track">
          <div className="mq-inner animate-marquee flex w-max whitespace-nowrap [&>*]:ml-10" style={{ ["--dur" as string]: "40s" }}>
            {row.map((t, i) => (
              <span key={i} className="flex items-center gap-10 text-3xl font-black md:text-5xl">
                {t}<span className={variant === "accent" ? "" : "text-accent"}>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
