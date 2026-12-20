import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { scrollToId } from "../lib/lenis";
import { LINKS } from "./Navbar";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".ft-letter", { yPercent: 100, stagger: 0.05, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".ft-big", start: "top 95%" } });
    gsap.from(".ft-col", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  });
  return (
    <footer ref={ref} className="relative overflow-hidden rounded-t-[3rem] bg-fg pt-20 text-bg">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-4 md:px-8">
        <div className="ft-col md:col-span-2">
          <div className="text-3xl font-black">بیایید چیزی فراتر از یک سایت بسازیم.</div>
          <p className="mt-4 max-w-md leading-8 opacity-60">طراحی، ریدیزاین و پشتیبانی وب‌سایت‌های وردپرسی با تمرکز بر تجربه کاربری، سرعت و جزئیات.</p>
          <form onSubmit={(e) => { e.preventDefault(); (e.currentTarget.elements[0] as HTMLInputElement).value = "✓ عضو خبرنامه شدید"; }} className="mt-8 flex max-w-md overflow-hidden rounded-full border border-bg/20 p-1.5">
            <input type="email" required placeholder="ایمیل شما برای خبرنامه" className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-bg/50" />
            <button className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)]">عضویت</button>
          </form>
        </div>
        <div className="ft-col">
          <div className="mb-5 text-sm opacity-50">دسترسی سریع</div>
          <ul className="flex flex-col gap-3">
            {LINKS.map((l) => <li key={l.id}><button onClick={() => scrollToId(l.id)} className="transition-all hover:mr-2 hover:text-accent">{l.t}</button></li>)}
          </ul>
        </div>
        <div className="ft-col">
          <div className="mb-5 text-sm opacity-50">خدمات</div>
          <ul className="flex flex-col gap-3">
            {["طراحی سایت", "ریدیزاین", "پشتیبانی وردپرس", "فروشگاه اینترنتی", "بهینه‌سازی سرعت"].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>
      <div className="ft-big mt-16 flex justify-center overflow-hidden px-4 font-display text-[19vw] font-extrabold leading-[0.85] tracking-tight" dir="ltr">
        {"DevMagic".split("").map((c, i) => (
          <span key={i} className={`ft-letter inline-block transition-colors duration-300 hover:text-accent ${i >= 3 ? "" : ""}`}>{c}</span>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-t border-bg/10 px-5 py-6 text-sm md:px-8">
        <span className="opacity-60">© ۱۴۰۵ — طراحی و توسعه با ✦ توسط محمدرضا صمدیان</span>
        <button onClick={() => scrollToId("#top")} className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[var(--accent-ink)] transition-transform hover:-translate-y-1" aria-label="بازگشت به بالا"><ArrowUp size={18} /></button>
      </div>
    </footer>
  );
}
