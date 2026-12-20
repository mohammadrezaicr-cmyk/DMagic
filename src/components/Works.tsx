import { useRef } from "react";
import { ArrowUpLeft } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const W = [
  { t: "خانه‌نو", c: "فروشگاه دکوراسیون داخلی", y: "۱۴۰۵", img: "./images/work-1.jpg", tags: ["وردپرس", "ووکامرس", "GSAP"], col: "#d9c7a7" },
  { t: "استپ‌شاپ", c: "فروشگاه کفش ورزشی", y: "۱۴۰۵", img: "./images/work-2.jpg", tags: ["فروشگاهی", "UI/UX", "سرعت"], col: "#8b5cf6" },
  { t: "آرتا استودیو", c: "وب‌سایت شرکتی معماری", y: "۱۴۰۴", img: "./images/work-3.jpg", tags: ["شرکتی", "ریدیزاین"], col: "#22d3ee" },
  { t: "پی‌لند", c: "پلتفرم پرداخت آنلاین", y: "۱۴۰۴", img: "./images/work-4.jpg", tags: ["لندینگ", "سئو"], col: "#ff6b3d" },
];

export default function Works() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    const cards = gsap.utils.toArray<HTMLElement>(".wk-card");
    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        gsap.to(card.querySelector(".wk-inner"), {
          scale: 0.88, opacity: 0.35, rotate: i % 2 ? 1.5 : -1.5, ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 15%", scrub: true },
        });
      }
      gsap.fromTo(card.querySelector("img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true } });
    });
  });
  return (
    <section id="works" ref={ref} className="relative mx-auto max-w-7xl px-5 py-28 md:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionTag en="Selected works" fa="نمونه‌کارهای منتخب" />
        <p className="mb-12 max-w-sm leading-8 text-muted">گوشه‌ای از پروژه‌هایی که با عشق و دقت طراحی و اجرا شده‌اند.</p>
      </div>
      <div className="flex flex-col gap-10">
        {W.map((w, i) => (
          <div key={w.t} className="wk-card sticky" style={{ top: `${90 + i * 22}px` }}>
            <div className="wk-inner group relative grid origin-top overflow-hidden rounded-[2rem] border border-line bg-card md:grid-cols-[1fr_1.4fr]" data-cursor="view">
              <div className="flex flex-col justify-between gap-8 p-8 md:p-12">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm text-muted">0{i + 1} / 0{W.length}</span>
                  <span className="h-3 w-3 rounded-full" style={{ background: w.col }} />
                </div>
                <div>
                  <div className="text-sm text-accent">{w.c}</div>
                  <h3 className="mt-2 text-5xl font-black md:text-6xl">{w.t}</h3>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {w.tags.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</span>)}
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-6">
                  <span className="text-sm text-muted">سال {w.y}</span>
                  <span className="flex items-center gap-2 text-sm font-bold">مشاهده پروژه <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-[var(--accent-ink)] transition-transform duration-500 group-hover:rotate-45"><ArrowUpLeft size={18} /></span></span>
                </div>
              </div>
              <div className="relative h-72 overflow-hidden md:h-[480px]">
                <img src={w.img} alt={w.t} className="h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-110" />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-card/40" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
