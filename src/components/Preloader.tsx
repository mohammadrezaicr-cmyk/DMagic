import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useLayoutEffect(() => {
    const o = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(o, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => setN(Math.round(o.v)) })
        .to(".pl-bar", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
        .from(".pl-word", { yPercent: 110, stagger: 0.08, duration: 0.8, ease: "power4.out" }, 0)
        .to(".pl-word", { yPercent: -110, stagger: 0.05, duration: 0.6, ease: "power3.in" })
        .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power4.inOut", onStart: onDone }, "-=0.2")
        .set(ref.current, { display: "none" });
    }, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div ref={ref} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg" style={{ clipPath: "inset(0 0 0 0)" }}>
      <div className="flex gap-3 overflow-hidden font-display text-5xl font-extrabold md:text-7xl" dir="ltr">
        {["Dev", "Magic", "✦"].map((w) => (
          <span key={w} className={`pl-word inline-block ${w === "✦" ? "text-accent" : ""}`}>{w}</span>
        ))}
      </div>
      <div className="mt-10 h-px w-64 overflow-hidden bg-line">
        <div className="pl-bar h-full origin-right scale-x-0 bg-accent" />
      </div>
      <div className="absolute bottom-10 left-10 font-display text-8xl font-extrabold text-accent/90 md:text-[10rem]" dir="ltr">
        {n}<span className="text-3xl">%</span>
      </div>
      <div className="absolute bottom-12 right-10 text-sm text-muted">در حال آماده‌سازی جادو...</div>
    </div>
  );
}
