import { useRef } from "react";
import { Quote, Star } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { SectionTag } from "./ui";

const T = [
  { n: "سارا محمدی", r: "مدیر برند خانه‌نو", a: 45, q: "سایت جدید ما نه‌تنها زیباتر شد، بلکه فروش آنلاین در ماه اول ۴۰٪ رشد کرد. دقت در جزئیات فوق‌العاده بود." },
  { n: "علی رضایی", r: "بنیان‌گذار استپ‌شاپ", a: 12, q: "سرعت سایت از ۸ ثانیه به زیر ۲ ثانیه رسید. ارتباط عالی و تحویل به‌موقع؛ قطعاً دوباره همکاری می‌کنیم." },
  { n: "مریم کریمی", r: "مدیر آرتا استودیو", a: 47, q: "ریدیزاین سایت باعث شد برند ما کاملاً حرفه‌ای دیده شود. انیمیشن‌ها حس زنده بودن به سایت داده‌اند." },
  { n: "حسین احمدی", r: "مدیر فنی پی‌لند", a: 33, q: "پشتیبانی سریع و مسئولانه. هر مشکلی در کمتر از چند ساعت حل می‌شد. کاملاً پیشنهاد می‌کنم." },
  { n: "نگار حسینی", r: "طراح لباس", a: 44, q: "سایت شخصی من دقیقاً همان چیزی شد که در ذهنم بود. مینیمال، شیک و سریع." },
  { n: "رضا موسوی", r: "مدیر کلینیک دندانپزشکی", a: 53, q: "از طریق سایت جدید، رزرو آنلاین نوبت‌ها دو برابر شده. تجربه کاربری بسیار روان است." },
];

function Card({ t }: { t: (typeof T)[number] }) {
  return (
    <div className="w-[340px] shrink-0 rounded-3xl border border-line bg-card p-7 transition-colors duration-300 hover:border-accent md:w-[420px]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-accent">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
        <Quote className="text-accent/40" size={30} />
      </div>
      <p className="mt-5 whitespace-normal leading-8">{t.q}</p>
      <div className="mt-6 flex items-center gap-3">
        <img src={`./images/avatars/avatar-${t.a}.jpg`} alt={t.n} className="h-12 w-12 rounded-full object-cover" />
        <div><div className="font-bold">{t.n}</div><div className="text-xs text-muted">{t.r}</div></div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.fromTo(".ts-row-1", { x: -150 }, { x: 150, ease: "none", scrollTrigger: { trigger: ref.current, scrub: 1 } });
    gsap.fromTo(".ts-row-2", { x: 150 }, { x: -150, ease: "none", scrollTrigger: { trigger: ref.current, scrub: 1 } });
  });
  const a = [...T, ...T], b = [...T.slice(3), ...T.slice(0, 3), ...T.slice(3), ...T.slice(0, 3)];
  return (
    <section ref={ref} className="overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8"><SectionTag en="Testimonials" fa="مشتریان چه می‌گویند" /></div>
      <div className="pause-hover flex flex-col gap-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="ts-row-1"><div className="animate-marquee flex w-max [&>*]:ml-6" style={{ ["--dur" as string]: "60s" }}>{a.map((t, i) => <Card key={i} t={t} />)}</div></div>
        <div className="ts-row-2"><div className="animate-marquee-rev flex w-max [&>*]:ml-6" style={{ ["--dur" as string]: "60s" }}>{b.map((t, i) => <Card key={i} t={t} />)}</div></div>
      </div>
    </section>
  );
}
