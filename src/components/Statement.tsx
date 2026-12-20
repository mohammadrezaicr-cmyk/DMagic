import { useRef } from "react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "+=180%", scrub: 1, pin: true } });
    tl.from(".stm-a", { xPercent: 60, opacity: 0 }, 0)
      .from(".stm-b", { xPercent: -60, opacity: 0 }, 0)
      .from(".stm-star", { scale: 0, rotate: -360 }, 0)
      .to(".stm-star", { scale: 30, opacity: 1, duration: 1.2, ease: "power2.in" }, 0.9)
      .to([".stm-a", ".stm-b", ".stm-label"], { opacity: 0, duration: 0.3 }, 1.2)
      .from(".stm-final", { opacity: 0, scale: 0.8, duration: 0.5 }, 1.7);
  });
  return (
    <section ref={ref} className="relative flex h-screen items-center justify-center overflow-hidden">
      <div className="stm-row flex flex-col items-center gap-4 text-center">
        <span className="stm-label font-display text-sm tracking-[0.4em] text-muted" dir="ltr">devmagic.ir ⌑</span>
        <h2 className="stm-a text-6xl font-black md:text-[9rem] md:leading-none">طراحی هدفمند</h2>
        <span className="stm-star relative z-10 inline-block text-6xl text-accent md:text-8xl">✦</span>
        <h2 className="stm-b text-6xl font-black text-stroke md:text-[9rem] md:leading-none">نتیجه ماندگار</h2>
      </div>
      <div className="stm-final pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center text-[var(--accent-ink)]">
        <p className="max-w-3xl text-3xl font-black leading-snug md:text-5xl">هر پیکسل دلیلی دارد؛ هر انیمیشن داستانی می‌گوید.</p>
        <span className="mt-6 font-display text-sm tracking-[0.3em] opacity-60" dir="ltr">CRAFTED WITH MAGIC</span>
      </div>
    </section>
  );
}
