import { useEffect, useRef } from "react";
import { ArrowDownLeft, Sparkles, Star, Zap } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { scrollToId } from "../lib/lenis";
import { Btn, SplitWords } from "./ui";

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGsap(ref, () => {
    tl.current = gsap.timeline({ paused: true })
      .from(".h-tag", { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out" })
      .from(".h-title .sw", { yPercent: 120, rotate: -4, stagger: 0.08, duration: 1.2, ease: "power4.out" }, "-=0.5")
      .from(".h-sub .sw", { yPercent: 120, stagger: 0.03, duration: 1, ease: "power4.out" }, "-=0.9")
      .from(".h-p", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
      .from(".h-btn", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(2)" }, "-=0.5")
      .from(".h-img", { clipPath: "inset(100% 0 0 0)", scale: 1.2, duration: 1.4, ease: "power4.inOut" }, 0.2)
      .from(".h-badge", { scale: 0, opacity: 0, stagger: 0.15, duration: 0.8, ease: "back.out(2.5)" }, "-=0.6")
      .from(".h-scroll", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4");

    gsap.to(".h-img-inner", { yPercent: 18, scale: 1.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".h-content", { yPercent: -25, opacity: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".h-bigtext", { xPercent: 30, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
  });

  useEffect(() => { if (ready) tl.current?.play(); }, [ready]);

  // mouse parallax
  useEffect(() => {
    const el = ref.current!;
    const move = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      gsap.to(".h-badge", { x: x * 40, y: y * 40, duration: 1, ease: "power3.out" });
      gsap.to(".h-orb", { x: x * -80, y: y * -80, duration: 1.5, ease: "power3.out" });
    };
    el.addEventListener("mousemove", move);
    return () => el.removeEventListener("mousemove", move);
  }, []);

  return (
    <section id="top" ref={ref} className="relative min-h-screen overflow-hidden pt-32 pb-16">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="h-orb animate-blob pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] bg-accent/25 blur-[120px]" />
      <div className="h-bigtext pointer-events-none absolute bottom-0 right-0 whitespace-nowrap font-display text-[22vw] font-extrabold leading-none text-stroke opacity-[0.07]" dir="ltr">DEVMAGIC</div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="h-content">
          <div className="mb-8 flex flex-wrap gap-2">
            {["طراحی سایت", "ریدیزاین", "پشتیبانی وردپرس"].map((t) => (
              <span key={t} className="h-tag rounded-full border border-line bg-card/50 px-4 py-1.5 text-sm text-muted backdrop-blur">
                <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />{t}
              </span>
            ))}
          </div>
          <h1 className="h-title text-6xl font-black leading-[1.05] md:text-8xl">
            <SplitWords text="محمدرضا" /><br />
            <SplitWords text="صمدیان" wordClass="text-accent" />
          </h1>
          <h2 className="h-sub mt-6 text-2xl font-bold text-fg/90 md:text-4xl">
            <SplitWords text="طراحی سایت‌هایی فراتر از یک ظاهر زیبا" />
          </h2>
          <p className="h-p mt-6 max-w-xl leading-8 text-muted">
            طراحی و بهینه‌سازی وب‌سایت‌های مدرن، سریع و واکنش‌گرا با وردپرس؛ از ساخت یک سایت جدید تا بازطراحی و پشتیبانی سایت فعلی شما.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="h-btn"><Btn onClick={() => scrollToId("#contact")}>درخواست طراحی سایت <ArrowDownLeft size={18} /></Btn></div>
            <div className="h-btn"><Btn variant="ghost" onClick={() => scrollToId("#services")}>مشاهده خدمات</Btn></div>
          </div>
          <div className="h-btn mt-12 flex items-center gap-4">
            <div className="flex -space-x-3 space-x-reverse">
              {[12, 32, 47, 5].map((i) => (
                <img key={i} src={`./images/avatars/avatar-${i}.jpg`} alt="" className="h-11 w-11 rounded-full border-2 border-bg object-cover" />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex gap-0.5 text-accent">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
              <span className="text-muted">+۱۲۰ مشتری راضی</span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="h-img relative aspect-[4/5] overflow-hidden rounded-[2.5rem] glow" data-cursor="hover">
            <img src="./images/hero.jpg" alt="محمدرضا صمدیان" className="h-img-inner h-full w-full scale-105 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </div>
          <div className="h-badge absolute -right-4 top-10 animate-floaty rounded-2xl border border-line bg-card/80 p-4 backdrop-blur-xl md:-right-10">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-[var(--accent-ink)]"><Zap size={18} /></span>
              <div><div className="font-display text-xl font-bold">98+</div><div className="text-xs text-muted">امتیاز سرعت</div></div>
            </div>
          </div>
          <div className="h-badge absolute -left-4 bottom-24 animate-floaty rounded-2xl border border-line bg-card/80 p-4 backdrop-blur-xl [animation-delay:1.5s] md:-left-10">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-fg text-bg"><Sparkles size={18} /></span>
              <div><div className="font-bold">+۶ سال</div><div className="text-xs text-muted">تجربه طراحی وب</div></div>
            </div>
          </div>
          <button onClick={() => scrollToId("#services")} className="h-badge h-scroll absolute -bottom-8 right-1/2 grid h-28 w-28 translate-x-1/2 place-items-center rounded-full bg-bg" data-cursor="hover">
            <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
              <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-current font-display text-[10.5px] uppercase tracking-[0.2em]"><textPath href="#circ">scroll down • devmagic • scroll down •</textPath></text>
            </svg>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[var(--accent-ink)]"><ArrowDownLeft className="-rotate-45" size={20} /></span>
          </button>
        </div>
      </div>
    </section>
  );
}
