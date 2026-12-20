import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowUpLeft, Code2, LifeBuoy, PenTool, Rocket, Search, ShoppingBag } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const S = [
  { i: Code2, t: "طراحی انواع وبسایت", d: "طراحی وب‌سایت شرکتی، فروشگاهی، شخصی و خدماتی با تجربه کاربری روان و ساختاری آماده توسعه.", tags: ["شرکتی", "شخصی", "خدماتی"] },
  { i: LifeBuoy, t: "پشتیبانی سایت", d: "نگهداری، رفع ایراد و به‌روزرسانی منظم؛ تا سایت شما پایدار، امن و آماده استفاده بماند.", tags: ["امنیت", "بکاپ", "آپدیت"] },
  { i: PenTool, t: "ریدیزاین", d: "بازنگری تجربه کاربری و ظاهر سایت فعلی؛ برای اینکه برند شما حرفه‌ای‌تر دیده شود و مسیر تبدیل کوتاه‌تر باشد.", tags: ["UI", "UX", "برندینگ"] },
  { i: ShoppingBag, t: "فروشگاه اینترنتی", d: "راه‌اندازی فروشگاه ووکامرس با درگاه پرداخت، مدیریت موجودی و تجربه خرید سریع روی موبایل.", tags: ["ووکامرس", "درگاه", "انبار"] },
  { i: Rocket, t: "بهینه‌سازی سرعت", d: "افزایش امتیاز Core Web Vitals، کش، فشرده‌سازی تصاویر و کاهش زمان بارگذاری تا زیر ۲ ثانیه.", tags: ["Lighthouse", "CDN", "کش"] },
  { i: Search, t: "سئو فنی", d: "ساختار استاندارد، اسکیما، نقشه سایت و بهینه‌سازی فنی برای دیده شدن بهتر در نتایج گوگل.", tags: ["Schema", "Sitemap", "On-page"] },
];

function Card({ s, n }: { s: (typeof S)[number]; n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number>(0);
  const initialized = useRef(false);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // The glow uses its own eased position so it trails the actual mouse slightly.
  const paint = () => {
    const el = ref.current;
    if (!el) return;

    current.current.x += (target.current.x - current.current.x) * 0.16;
    current.current.y += (target.current.y - current.current.y) * 0.16;
    el.style.setProperty("--mouse-x", `${current.current.x}px`);
    el.style.setProperty("--mouse-y", `${current.current.y}px`);

    const distance = Math.abs(target.current.x - current.current.x) + Math.abs(target.current.y - current.current.y);
    if (distance > 0.15) frame.current = requestAnimationFrame(paint);
    else frame.current = 0;
  };

  const followMouse = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };

    if (!initialized.current) {
      current.current = { ...target.current };
      initialized.current = true;
    }
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  const resetGlow = () => {
    initialized.current = false;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
  };

  const I = s.i;
  return (
    <div
      ref={ref}
      onMouseEnter={followMouse}
      onMouseMove={followMouse}
      onMouseLeave={resetGlow}
      data-cursor="hover"
      className="srv-card relative overflow-hidden rounded-3xl border border-line bg-card p-8"
    >
      <span className="srv-mouse-shadow" aria-hidden="true" />

      <div className="relative z-10 flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent"><I size={26} /></span>
        <span className="font-display text-5xl font-extrabold text-stroke opacity-30">0{n}</span>
      </div>
      <h3 className="relative z-10 mt-8 text-2xl font-black">{s.t}</h3>
      <p className="relative z-10 mt-4 leading-8 text-muted">{s.d}</p>
      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {s.tags.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</span>)}
      </div>
      <div className="relative z-10 mt-8 flex items-center justify-between border-t border-line pt-6">
        <span className="text-sm font-bold">اطلاعات بیشتر</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line"><ArrowUpLeft size={18} /></span>
      </div>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.from(".srv-card", { y: 120, opacity: 0, rotate: 3, stagger: { each: 0.12, grid: "auto" }, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".srv-grid", start: "top 80%" } });
  });
  return (
    <section id="services" ref={ref} className="relative mx-auto max-w-7xl px-5 py-28 md:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionTag en="Services" fa="خدمات من" />
        <p className="mb-12 max-w-md leading-8 text-muted">هر پروژه با یک هدف مشخص شروع می‌شود؛ من کمک می‌کنم سایت شما نه فقط زیبا، بلکه سریع، امن و فروش‌محور باشد.</p>
      </div>
      <div className="srv-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {S.map((s, i) => <Card key={s.t} s={s} n={i + 1} />)}
      </div>
    </section>
  );
}
