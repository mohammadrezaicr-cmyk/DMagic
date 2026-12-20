import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

const SL = [
  { img: "./images/showcase-1.jpg", k: "خانه، شکلِ آرامش است", t: "فضایی برای زندگیِ بهتر.", s: "سادگی در جزئیات، حس خوب در هر روز" },
  { img: "./images/showcase-2.jpg", k: "مینیمال، گرم و صمیمی", t: "جزئیاتی که خانه می‌سازند.", s: "چوب طبیعی، رنگ‌های آرام و نور ملایم" },
  { img: "./images/showcase-3.jpg", k: "طراحی برای هر روز", t: "آشپزخانه‌ای برای دورهمی.", s: "کاربردی، زیبا و ماندگار برای سال‌ها" },
];

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useGsap(ref, () => {
    gsap.fromTo(".sc-frame", { clipPath: "inset(18% 12% 18% 12% round 3rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", ease: "none", scrollTrigger: { trigger: ".sc-frame", start: "top 90%", end: "top 20%", scrub: true } });
    gsap.from(".sc-head > *", { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: ref.current, start: "top 80%" } });
  });

  useEffect(() => {
    const el = ref.current!;
    gsap.fromTo(el.querySelectorAll(".sc-txt"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "power3.out" });
    gsap.fromTo(el.querySelector(`.sc-img-${i}`), { scale: 1.2 }, { scale: 1, duration: 1.6, ease: "power3.out" });
  }, [i]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % SL.length), 5000);
    return () => clearTimeout(t);
  }, [i, paused]);

  const s = SL[i];
  return (
    <section ref={ref} className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="sc-head mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 text-accent"><span className="h-px w-10 bg-accent" /><span className="font-display text-sm uppercase tracking-[0.3em]">Live demo</span></div>
          <h2 className="mt-3 text-4xl font-black md:text-6xl">پیش‌نمایش زنده پروژه</h2>
        </div>
        <p className="max-w-sm leading-8 text-muted">نسخه تعاملی صفحه اصلی «خانه‌نو» — با اسلایدر خودکار و انیمیشن‌های نرم.</p>
      </div>

      <div className="sc-frame overflow-hidden rounded-[2rem] border border-line bg-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="flex items-center gap-3 border-b border-line px-5 py-3" dir="ltr">
          <span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-yellow-400" /><span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="mx-auto rounded-full bg-bg2 px-6 py-1 text-xs text-muted">khanehno.ir</span>
        </div>
        <div className="relative h-[75vh] min-h-[520px] overflow-hidden text-white">
          {SL.map((x, k) => (
            <img key={k} src={x.img} alt="" className={`sc-img-${k} absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 md:p-10">
            <span className="text-xl font-black">خانه‌نو</span>
            <span className="rounded-full border border-white/30 px-4 py-2 text-sm backdrop-blur">دیدن مجموعه</span>
          </div>
          <div className="absolute inset-y-0 right-0 flex max-w-2xl flex-col justify-center p-6 md:p-14">
            <span key={"k" + i} className="sc-txt text-sm text-white/70">{s.k}</span>
            <h3 key={"t" + i} className="sc-txt mt-4 text-5xl font-black leading-tight md:text-7xl">{s.t}</h3>
            <p key={"s" + i} className="sc-txt mt-5 text-lg text-white/80">{s.s}</p>
            <button key={"b" + i} className="sc-txt mt-8 w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-105">کشف مجموعه ↗</button>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-6 p-6 md:p-10" dir="ltr">
            <span className="hidden font-display text-xs tracking-[0.3em] text-white/70 sm:block">DESIGNED FOR BETTER LIVING</span>
            <div className="flex items-center gap-4">
              <span className="font-display text-sm">0{i + 1} — 0{SL.length}</span>
              <div className="flex gap-1.5">
                {SL.map((_, k) => (
                  <button key={k} onClick={() => setI(k)} className="h-1 w-10 overflow-hidden rounded-full bg-white/30" aria-label={`اسلاید ${k + 1}`}>
                    <span className={`block h-full origin-left bg-white ${k === i ? (paused ? "w-full" : "animate-[fill_5s_linear_forwards]") : k < i ? "w-full" : "w-0"}`} />
                  </button>
                ))}
              </div>
              <button onClick={() => setI((i - 1 + SL.length) % SL.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-black"><ArrowLeft size={16} /></button>
              <button onClick={() => setI((i + 1) % SL.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-black"><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fill{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}
