import { useRef } from "react";
import { Lightbulb, Layout, Code, TestTube2, Rocket } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

const STEPS = [
  { i: Lightbulb, t: "کشف و گفتگو", d: "شناخت کسب‌وکار، مخاطب، رقبا و هدف اصلی سایت. همه چیز با یک جلسه گفتگوی رایگان شروع می‌شود.", w: "۱–۲ روز" },
  { i: Layout, t: "طراحی رابط کاربری", d: "وایرفریم، معماری اطلاعات و طراحی بصری در فیگما؛ قبل از هر خط کد، ظاهر نهایی را می‌بینید.", w: "۳–۵ روز" },
  { i: Code, t: "توسعه و پیاده‌سازی", d: "پیاده‌سازی دقیق با وردپرس، انیمیشن‌های روان، ریسپانسیو کامل و کدنویسی بهینه.", w: "۵–۱۰ روز" },
  { i: TestTube2, t: "تست و بهینه‌سازی", d: "تست روی دستگاه‌های مختلف، بهینه‌سازی سرعت، سئو فنی و رفع هرگونه ایراد.", w: "۲–۳ روز" },
  { i: Rocket, t: "تحویل و پشتیبانی", d: "انتشار سایت، آموزش مدیریت محتوا و پشتیبانی رایگان تا ۳ ماه پس از تحویل.", w: "همیشه" },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    const track = ref.current!.querySelector<HTMLElement>(".pr-track")!;
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    gsap.to(track, {
      x: () => dist(),
      ease: "none",
      scrollTrigger: { trigger: ".pr-pin", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    gsap.to(".pr-bar", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pr-pin", start: "top top", end: () => "+=" + dist(), scrub: true } });
    gsap.from(".pr-card", { y: 120, opacity: 0, rotate: -4, stagger: 0.1, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
  });
  return (
    <section id="process" ref={ref} className="relative">
      <div className="pr-pin flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between gap-6 px-5 md:px-8">
          <div>
            <div className="flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" /><span className="font-display text-sm uppercase tracking-[0.3em]">Process</span></div>
            <h2 className="mt-3 text-4xl font-black md:text-6xl">فرآیند همکاری</h2>
          </div>
          <div className="hidden w-64 md:block">
            <div className="mb-2 text-left text-xs text-muted">اسکرول کنید ←</div>
            <div className="h-1 overflow-hidden rounded-full bg-line"><div className="pr-bar h-full origin-right scale-x-0 bg-accent" /></div>
          </div>
        </div>
        <div className="pr-track flex w-max gap-6 px-5 md:px-8 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {STEPS.map((s, i) => {
            const I = s.i;
            return (
              <article key={s.t} className="pr-card group relative flex h-[56vh] min-h-[380px] w-[82vw] flex-col justify-between overflow-hidden rounded-[2rem] border border-line bg-card p-8 sm:w-[460px] md:p-10">
                <span className="pointer-events-none absolute -bottom-10 -left-4 font-display text-[12rem] font-extrabold leading-none text-stroke opacity-10 transition-all duration-700 group-hover:opacity-40">0{i + 1}</span>
                <div className="pr-anim flex items-center justify-between">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent text-[var(--accent-ink)]"><I size={28} /></span>
                  <span className="rounded-full border border-line px-4 py-1.5 text-sm text-muted">{s.w}</span>
                </div>
                <div>
                  <div className="pr-anim font-display text-sm text-accent">STEP 0{i + 1}</div>
                  <h3 className="pr-anim mt-2 text-3xl font-black">{s.t}</h3>
                  <p className="pr-anim relative mt-4 leading-8 text-muted">{s.d}</p>
                </div>
              </article>
            );
          })}
          <article className="pr-card flex h-[56vh] min-h-[380px] w-[82vw] flex-col items-center justify-center rounded-[2rem] bg-accent p-10 text-center text-[var(--accent-ink)] sm:w-[460px]">
            <div className="pr-anim text-6xl">✦</div>
            <h3 className="pr-anim mt-6 text-4xl font-black">آماده‌اید شروع کنیم؟</h3>
            <p className="pr-anim mt-4 opacity-70">مشاوره اولیه کاملاً رایگان است.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
