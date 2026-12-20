import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("cursor-none-all");
    const xd = gsap.quickTo(dot.current, "x", { duration: 0.1 });
    const yd = gsap.quickTo(dot.current, "y", { duration: 0.1 });
    const xr = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const yr = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const move = (e: MouseEvent) => {
      xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY);
      const t = (e.target as HTMLElement).closest("[data-cursor], a, button, input, textarea") as HTMLElement | null;
      const mode = t?.dataset.cursor;
      if (mode === "view") {
        gsap.to(ring.current, { width: 96, height: 96, backgroundColor: "var(--accent)", duration: 0.3 });
        label.current!.textContent = "مشاهده";
        gsap.to(label.current, { opacity: 1, duration: 0.2 });
      } else if (t) {
        gsap.to(ring.current, { width: 64, height: 64, backgroundColor: "color-mix(in srgb, var(--accent) 20%, transparent)", duration: 0.3 });
        gsap.to(label.current, { opacity: 0, duration: 0.2 });
      } else {
        gsap.to(ring.current, { width: 36, height: 36, backgroundColor: "transparent", duration: 0.3 });
        gsap.to(label.current, { opacity: 0, duration: 0.2 });
      }
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); document.documentElement.classList.remove("cursor-none-all"); };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      <div ref={ring} className="fixed left-0 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent">
        <span ref={label} className="text-xs font-bold text-[var(--accent-ink)] opacity-0" />
      </div>
    </div>
  );
}
