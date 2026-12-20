import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Palette, Menu, X } from "lucide-react";
import { gsap } from "../lib/gsap";
import { scrollToId, getLenis } from "../lib/lenis";

const ACCENTS = [
  { c: "#c6f432", ink: "#0b0b0f", n: "لیمویی" },
  { c: "#8b5cf6", ink: "#ffffff", n: "بنفش" },
  { c: "#ff6b3d", ink: "#0b0b0f", n: "نارنجی" },
  { c: "#22d3ee", ink: "#0b0b0f", n: "فیروزه‌ای" },
  { c: "#f472b6", ink: "#0b0b0f", n: "صورتی" },
];
export const LINKS = [
  { id: "#services", t: "خدمات" },
  { id: "#about", t: "درباره من" },
  { id: "#process", t: "فرآیند" },
  { id: "#works", t: "نمونه‌کارها" },
  { id: "#pricing", t: "تعرفه‌ها" },
  { id: "#faq", t: "سوالات" },
  { id: "#contact", t: "تماس" },
];

export default function Navbar({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [light, setLight] = useState(() => localStorage.getItem("dm-theme") === "light");
  const [acc, setAcc] = useState(() => Number(localStorage.getItem("dm-accent") ?? 0));
  const [pal, setPal] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("dm-theme", light ? "light" : "dark");
  }, [light]);
  useEffect(() => {
    const a = ACCENTS[acc] ?? ACCENTS[0];
    document.documentElement.style.setProperty("--accent", a.c);
    document.documentElement.style.setProperty("--accent-ink", a.ink);
    localStorage.setItem("dm-accent", String(acc));
  }, [acc]);

  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 300 && !menu);
      setScrolled(y > 40);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [menu]);

  useEffect(() => {
    if (!ready) return;
    gsap.fromTo(ref.current, { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power4.out" });
  }, [ready]);

  useEffect(() => {
    const l = getLenis();
    if (menu) l?.stop(); else l?.start();
    if (menu) gsap.fromTo(".mm-link", { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: 0.8, ease: "power4.out", delay: 0.2 });
  }, [menu]);

  const go = (id: string) => { setMenu(false); setTimeout(() => scrollToId(id), 50); };

  return (
    <>
      <header ref={ref} className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 opacity-0 transition-[translate] duration-500 md:px-8 ${hidden ? "-translate-y-[130%]" : ""}`}>
        <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 md:px-6 ${scrolled ? "border-line bg-bg/70 backdrop-blur-xl" : "border-transparent"}`}>
          <button onClick={() => go("#top")} className="flex items-center gap-2 font-display text-xl font-extrabold" dir="ltr" data-cursor="hover">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-[var(--accent-ink)]">✦</span>
            DevMagic
          </button>
          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button onClick={() => go(l.id)} className="group relative overflow-hidden rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full">{l.t}</span>
                  <span className="absolute inset-x-0 top-full block py-2 text-accent transition-transform duration-300 group-hover:-translate-y-full">{l.t}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button onClick={() => setPal(!pal)} className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-sm hover:border-accent" aria-label="تغییر رنگ">
                <Palette size={16} className="text-accent" />
                <span className="hidden sm:inline">تغییر رنگ</span>
              </button>
              <div className={`absolute left-0 top-14 flex gap-2 rounded-2xl border border-line bg-card p-3 shadow-2xl transition-all duration-300 ${pal ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                {ACCENTS.map((a, i) => (
                  <button key={a.c} title={a.n} onClick={() => { setAcc(i); setPal(false); }} className={`h-7 w-7 rounded-full transition-transform hover:scale-125 ${acc === i ? "ring-2 ring-fg ring-offset-2 ring-offset-card" : ""}`} style={{ background: a.c }} />
                ))}
              </div>
            </div>
            <button onClick={() => setLight(!light)} className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent" aria-label="حالت روشن/تاریک">
              {light ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button onClick={() => go("#contact")} className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] md:block">شروع پروژه</button>
            <button onClick={() => setMenu(true)} className="grid h-10 w-10 place-items-center rounded-full bg-fg text-bg lg:hidden" aria-label="منو"><Menu size={18} /></button>
          </div>
        </nav>
      </header>

      <div className={`fixed inset-0 z-[60] flex flex-col bg-accent p-8 text-[var(--accent-ink)] transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${menu ? "[clip-path:circle(150%_at_10%_5%)]" : "[clip-path:circle(0%_at_10%_5%)]"}`}>
        <button onClick={() => setMenu(false)} className="mr-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--accent-ink)] text-accent"><X /></button>
        <ul className="mt-10 flex flex-col gap-2">
          {LINKS.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <button onClick={() => go(l.id)} className="mm-link flex items-baseline gap-4 text-5xl font-black">
                <span className="font-display text-sm opacity-50">0{i + 1}</span>{l.t}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-auto text-sm opacity-70">hello@devmagic.ir</p>
      </div>
    </>
  );
}
