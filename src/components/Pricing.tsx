import { useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { scrollToId } from "../lib/lenis";
import { SectionTag } from "./ui";

const P = [
  { n: "شروع", d: "برای کسب‌وکارهای نوپا و سایت شخصی", p: [12, 9], f: ["تا ۵ صفحه اختصاصی", "طراحی ریسپانسیو", "فرم تماس", "سئو پایه", "۱ ماه پشتیبانی"], no: ["انیمیشن پیشرفته", "فروشگاه"] },
  { n: "حرفه‌ای", d: "محبوب‌ترین انتخاب برای کسب‌وکارها", p: [28, 21], hot: true, f: ["تا ۱۵ صفحه اختصاصی", "طراحی UI اختصاصی در فیگما", "انیمیشن‌های GSAP", "بهینه‌سازی سرعت ۹۰+", "سئو فنی کامل", "۳ ماه پشتیبانی"], no: [] },
  { n: "فروشگاهی", d: "فروشگاه کامل با ووکامرس", p: [45, 34], f: ["محصولات نامحدود", "درگاه پرداخت و پیامک", "پنل مدیریت سفارشات", "طراحی اختصاصی", "انیمیشن و تجربه خرید روان", "۶ ماه پشتیبانی"], no: [] },
];

export default function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<0 | 1>(0);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.from(".pc-card", { y: 100, opacity: 0, stagger: 0.15, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ".pc-grid", start: "top 80%" } });
  });
  const flip = (m: 0 | 1) => {
    setMode(m);
    gsap.fromTo(".pc-price", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" });
  };
  return (
    <section id="pricing" ref={ref} className="relative bg-bg2 py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionTag en="Pricing" fa="تعرفه طراحی سایت" center />
        <div className="-mt-4 mb-14 flex justify-center">
          <div className="relative flex rounded-full border border-line bg-card p-1.5">
            <span className={`absolute inset-y-1.5 w-[calc(50%-6px)] rounded-full bg-accent transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${mode === 0 ? "right-1.5" : "right-[calc(50%)]"}`} />
            {["سایت جدید", "ریدیزاین"].map((t, k) => (
              <button key={t} onClick={() => flip(k as 0 | 1)} className={`relative z-10 w-32 rounded-full py-2.5 text-sm font-bold transition-colors ${mode === k ? "text-[var(--accent-ink)]" : "text-muted"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="pc-grid grid items-center gap-6 lg:grid-cols-3">
          {P.map((p) => (
            <div key={p.n} className={`pc-card relative overflow-hidden rounded-[2rem] border p-8 transition-transform duration-500 hover:-translate-y-3 md:p-10 ${p.hot ? "border-accent bg-accent text-[var(--accent-ink)] lg:scale-105" : "border-line bg-card"}`}>
              {p.hot && <span className="absolute left-6 top-6 rounded-full bg-[var(--accent-ink)] px-3 py-1 text-xs font-bold text-accent">پیشنهاد ویژه</span>}
              <h3 className="text-2xl font-black">{p.n}</h3>
              <p className={`mt-2 text-sm ${p.hot ? "opacity-70" : "text-muted"}`}>{p.d}</p>
              <div className="mt-8 flex items-end gap-2 overflow-hidden">
                <span className="pc-price inline-block text-6xl font-black">{p.p[mode].toLocaleString("fa-IR")}</span>
                <span className={`mb-2 text-sm ${p.hot ? "opacity-70" : "text-muted"}`}>میلیون تومان</span>
              </div>
              <div className={`my-8 h-px ${p.hot ? "bg-black/15" : "bg-line"}`} />
              <ul className="flex flex-col gap-4">
                {p.f.map((f) => <li key={f} className="flex items-center gap-3 text-sm"><Check size={18} className={p.hot ? "" : "text-accent"} />{f}</li>)}
                {p.no.map((f) => <li key={f} className="flex items-center gap-3 text-sm opacity-40 line-through"><X size={18} />{f}</li>)}
              </ul>
              <button onClick={() => scrollToId("#contact")} className={`mt-10 w-full rounded-full py-4 text-sm font-bold transition-transform hover:scale-[1.03] ${p.hot ? "bg-[var(--accent-ink)] text-accent" : "bg-fg text-bg"}`}>انتخاب پلن</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
