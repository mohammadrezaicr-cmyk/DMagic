import { useRef } from "react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const SK = [
  { t: "WordPress", v: 95 }, { t: "Elementor Pro", v: 92 }, { t: "UI/UX Design", v: 88 },
  { t: "HTML / CSS", v: 94 }, { t: "JavaScript & GSAP", v: 82 }, { t: "WooCommerce", v: 90 },
];
const TOOLS = ["Figma", "WordPress", "Elementor", "WooCommerce", "GSAP", "Tailwind", "PHP", "JavaScript", "Photoshop", "Cloudflare", "Rank Math", "LiteSpeed"];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.utils.toArray<HTMLElement>(".sk-row").forEach((row) => {
      const bar = row.querySelector(".sk-bar")!, num = row.querySelector(".sk-num")!, v = Number(row.dataset.v), o = { n: 0 };
      const st = { trigger: row, start: "top 88%" };
      gsap.fromTo(bar, { width: "0%" }, { width: v + "%", duration: 1.8, ease: "power3.out", scrollTrigger: st });
      gsap.to(o, { n: v, duration: 1.8, ease: "power3.out", scrollTrigger: st, onUpdate: () => (num.textContent = Math.round(o.n) + "%") });
    });
    gsap.from(".tl-chip", { scale: 0, opacity: 0, rotate: () => gsap.utils.random(-30, 30), stagger: { each: 0.05, from: "random" }, duration: 0.7, ease: "back.out(2)", scrollTrigger: { trigger: ".tl-wrap", start: "top 85%" } });
  });
  return (
    <section ref={ref} className="mx-auto grid max-w-7xl gap-16 px-5 py-28 md:px-8 lg:grid-cols-2">
      <div>
        <SectionTag en="Skills" fa="مهارت‌ها و ابزارها" />
        <p className="leading-8 text-muted">ترکیب طراحی و توسعه؛ از اولین اسکچ در فیگما تا آخرین بهینه‌سازی سرعت روی سرور.</p>
        <div className="tl-wrap mt-10 flex flex-wrap gap-3" dir="ltr">
          {TOOLS.map((t) => (
            <span key={t} className="tl-chip cursor-default rounded-full border border-line bg-card px-5 py-2.5 font-display text-sm font-semibold transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-[var(--accent-ink)]">{t}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-8">
        {SK.map((s) => (
          <div key={s.t} className="sk-row" data-v={s.v}>
            <div className="mb-3 flex justify-between font-display font-semibold" dir="ltr">
              <span>{s.t}</span><span className="sk-num text-accent">0%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-line" dir="ltr">
              <div className="sk-bar relative h-full rounded-full bg-accent">
                <span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-4 border-bg bg-accent" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
