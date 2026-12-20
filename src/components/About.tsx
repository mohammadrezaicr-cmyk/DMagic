import { useRef } from "react";
import { Award, Coffee, Heart, MapPin } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const TEXT = "من محمدرضا صمدیان هستم؛ طراح و توسعه‌دهنده وب با تمرکز بر طراحی و توسعه وب‌سایت‌های حرفه‌ای با وردپرس. علاقه‌مند به خلق تجربه‌های دیجیتال مدرن، کاربردی و روان هستم و تلاش می‌کنم با ترکیب طراحی زیبا، عملکرد فنی مناسب و توجه به جزئیات، وب‌سایت‌هایی متناسب با نیاز هر کسب‌وکار خلق کنم.";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.fromTo(".ab-w", { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".ab-text", start: "top 75%", end: "bottom 45%", scrub: true } });
    gsap.from(".ab-card", { y: 80, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ab-cards", start: "top 85%" } });
    gsap.to(".ab-ring", { rotate: 360, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
  });
  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-bg2 py-28">
      <div className="ab-ring pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full border border-dashed border-accent/30" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionTag en="About me" fa="درباره من" />
        <p className="ab-text text-2xl font-bold leading-[1.9] md:text-4xl md:leading-[1.8]">
          {TEXT.split(" ").map((w, i) => (
            <span key={i} className={`ab-w ${["وردپرس.", "مدرن،", "جزئیات،", "صمدیان"].includes(w) ? "text-accent" : ""}`}>{w} </span>
          ))}
        </p>
        <p className="mt-8 max-w-2xl leading-8 text-muted">زمینه فعالیت من شامل طراحی، بازطراحی و پشتیبانی وب‌سایت است. باور دارم یک سایت خوب، ترکیبی از زیبایی، سرعت و هدف است.</p>
        <div className="ab-cards mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: MapPin, t: "موقعیت", v: "ایران — دورکاری" },
            { i: Award, t: "تخصص", v: "وردپرس و المنتور" },
            { i: Coffee, t: "فنجان قهوه", v: "+۲٬۴۰۰ فنجان" },
            { i: Heart, t: "علاقه", v: "انیمیشن و جزئیات" },
          ].map(({ i: I, t, v }) => (
            <div key={t} className="ab-card group rounded-3xl border border-line bg-card p-6 transition-transform duration-500 hover:-translate-y-2">
              <I className="text-accent transition-transform duration-500 group-hover:scale-125" />
              <div className="mt-6 text-sm text-muted">{t}</div>
              <div className="mt-1 text-lg font-bold">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
