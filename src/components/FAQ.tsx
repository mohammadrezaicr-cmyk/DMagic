import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";
import { ScrollTrigger } from "../lib/gsap";
import { SectionTag } from "./ui";

const Q = [
  { q: "طراحی یک سایت چقدر زمان می‌برد؟", a: "بسته به نوع و حجم پروژه، یک سایت شرکتی معمولاً بین ۲ تا ۴ هفته و یک فروشگاه اینترنتی بین ۴ تا ۶ هفته زمان می‌برد." },
  { q: "آیا بعد از تحویل می‌توانم خودم محتوا را تغییر دهم؟", a: "بله. تمام سایت‌ها با وردپرس و صفحه‌ساز ساخته می‌شوند و یک جلسه آموزش مدیریت محتوا هم به شما ارائه می‌شود." },
  { q: "هزینه هاست و دامنه در قیمت لحاظ شده است؟", a: "هزینه هاست و دامنه جداگانه است، اما در انتخاب و خرید بهترین سرویس متناسب با پروژه کنار شما هستم." },
  { q: "پشتیبانی بعد از تحویل شامل چه مواردی است؟", a: "رفع ایرادات فنی، به‌روزرسانی افزونه‌ها، بکاپ‌گیری منظم، بررسی امنیت و پاسخگویی به سوالات شما." },
  { q: "آیا سایت فعلی من قابل ریدیزاین است؟", a: "قطعاً. ابتدا سایت فعلی را از نظر تجربه کاربری، سرعت و سئو بررسی می‌کنم و سپس طرح جدیدی بدون از دست رفتن رتبه گوگل ارائه می‌دهم." },
  { q: "نحوه پرداخت به چه صورت است؟", a: "پرداخت در سه مرحله انجام می‌شود: ۴۰٪ شروع پروژه، ۳۰٪ تأیید طراحی و ۳۰٪ هنگام تحویل نهایی." },
];

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useGsap(ref, () => {
    gsap.from(".reveal-tag .sw", { yPercent: 120, stagger: 0.06, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".reveal-tag", start: "top 85%" } });
    gsap.from(".fq-item", { x: -80, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".fq-list", start: "top 80%" } });
  });
  const toggle = (i: number) => {
    setOpen(open === i ? null : i);
    setTimeout(() => ScrollTrigger.refresh(), 550);
  };
  return (
    <section id="faq" ref={ref} className="mx-auto grid max-w-7xl gap-12 px-5 py-28 md:px-8 lg:grid-cols-[1fr_1.6fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionTag en="FAQ" fa="سوالات متداول" />
        <p className="leading-8 text-muted">جواب سوالتان را پیدا نکردید؟ کافیست پیام بدهید؛ در کمتر از ۲۴ ساعت پاسخ می‌دهم.</p>
      </div>
      <div className="fq-list flex flex-col gap-4">
        {Q.map((x, i) => (
          <div key={i} className={`fq-item overflow-hidden rounded-3xl border transition-colors duration-500 ${open === i ? "border-accent bg-card" : "border-line"}`}>
            <button onClick={() => toggle(i)} className="flex w-full items-center justify-between gap-4 p-6 text-right md:p-7">
              <span className="flex items-center gap-4 text-lg font-bold"><span className="font-display text-sm text-accent">0{i + 1}</span>{x.q}</span>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500 ${open === i ? "rotate-[135deg] bg-accent text-[var(--accent-ink)]" : "border border-line"}`}><Plus size={18} /></span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-6 pb-7 leading-8 text-muted md:px-7 md:pr-16">{x.a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
