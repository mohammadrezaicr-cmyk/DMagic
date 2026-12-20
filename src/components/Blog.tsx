import { useRef } from "react";
import { ArrowUpLeft, Clock } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const B = [
  { t: "۷ ترفند برای افزایش سرعت سایت وردپرسی", c: "بهینه‌سازی", r: "۶ دقیقه", d: "۲۸ آذر ۱۴۰۵", img: "./images/blog-1.jpg" },
  { t: "چه زمانی سایت شما به ریدیزاین نیاز دارد؟", c: "ریدیزاین", r: "۴ دقیقه", d: "۱۵ آذر ۱۴۰۵", img: "./images/blog-2.jpg" },
  { t: "انیمیشن در وب؛ زیبایی یا مزاحمت؟", c: "طراحی", r: "۵ دقیقه", d: "۲ آذر ۱۴۰۵", img: "./images/blog-3.jpg" },
];

export default function Blog() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.utils.toArray<HTMLElement>(".bl-card").forEach((c, i) => {
      gsap.from(c, { y: 100 + i * 40, opacity: 0, duration: 1.2, ease: "power4.out", scrollTrigger: { trigger: c, start: "top 92%" } });
      gsap.fromTo(c.querySelector(".bl-imgwrap"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: c, start: "top 88%" } });
    });
  });
  return (
    <section ref={ref} className="bg-bg2 py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTag en="Journal" fa="آخرین مقالات" />
          <a href="#" onClick={(e) => e.preventDefault()} className="mb-12 flex items-center gap-2 font-bold text-accent">همه مقالات <ArrowUpLeft size={18} /></a>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {B.map((b) => (
            <article key={b.t} className="bl-card group" data-cursor="view">
              <div className="bl-imgwrap relative aspect-[4/3] overflow-hidden rounded-3xl">
                <img src={b.img} alt={b.t} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                <span className="absolute right-4 top-4 rounded-full bg-bg/80 px-3 py-1 text-xs backdrop-blur">{b.c}</span>
              </div>
              <div className="mt-5 flex items-center gap-4 text-xs text-muted">
                <span>{b.d}</span><span className="flex items-center gap-1"><Clock size={12} />{b.r}</span>
              </div>
              <h3 className="mt-3 text-xl font-black leading-9">
                <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_2px] bg-right-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">{b.t}</span>
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
