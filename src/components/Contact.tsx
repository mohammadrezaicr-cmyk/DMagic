import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AtSign, Globe, Mail, Phone, Send } from "lucide-react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

const SERVICES = ["طراحی سایت", "ریدیزاین", "پشتیبانی وردپرس", "فروشگاه اینترنتی", "سئو و سرعت"];
const BUDGETS = ["زیر ۱۵ میلیون", "۱۵ تا ۳۰ میلیون", "۳۰ تا ۵۰ میلیون", "بیش از ۵۰ میلیون"];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [svc, setSvc] = useState<string[]>(["طراحی سایت"]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", msg: "" });

  useGsap(ref, () => {
    gsap.fromTo(".ct-big", { scale: 0.6, opacity: 0.2 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: ".ct-big", start: "top bottom", end: "center 55%", scrub: true } });
    gsap.from(".ct-anim", { y: 60, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".ct-grid", start: "top 80%" } });
  });

  useEffect(() => {
    if (!sent || !ref.current) return;
    const ok = ref.current.querySelector<HTMLElement>(".ct-ok");
    if (!ok) return;
    const tween = gsap.fromTo(ok, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(2)" });
    const timeout = window.setTimeout(() => setSent(false), 4500);
    return () => { window.clearTimeout(timeout); tween.kill(); };
  }, [sent]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const all = JSON.parse(localStorage.getItem("dm-requests") || "[]");
    all.push({ ...form, services: svc, budget, at: new Date().toISOString() });
    localStorage.setItem("dm-requests", JSON.stringify(all));
    setSent(true);
    setForm({ name: "", phone: "", msg: "" });
  };

  const input = "w-full border-b border-line bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-muted/60 focus:border-accent";
  return (
    <section id="contact" ref={ref} className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="ct-big text-center text-[14vw] font-black leading-none md:text-[9rem]">
          بیا <span className="text-accent">جادو</span> کنیم<span className="text-accent">.</span>
        </h2>
        <div className="ct-grid mt-20 grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-6">
            <p className="ct-anim text-xl leading-9 text-muted">ایده‌ای در ذهن دارید؟ فرم را پر کنید یا مستقیم تماس بگیرید. مشاوره اولیه رایگان است.</p>
            {[
              { i: Mail, t: "ایمیل", v: "hello@devmagic.ir" },
              { i: Phone, t: "تلفن", v: "۰۹۱۲ ۰۰۰ ۰۰۰۰" },
            ].map(({ i: I, t, v }) => (
              <div key={t} className="ct-anim group flex items-center gap-4 rounded-3xl border border-line p-5 transition-colors hover:border-accent" data-cursor="hover">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-[var(--accent-ink)]"><I size={20} /></span>
                <div><div className="text-xs text-muted">{t}</div><div className="font-bold" dir="ltr">{v}</div></div>
              </div>
            ))}
            <div className="ct-anim flex gap-3">
              {[AtSign, Globe, Send].map((I, k) => (
                <a key={k} href="#" onClick={(e) => e.preventDefault()} className="grid h-12 w-12 place-items-center rounded-full border border-line transition-all hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-[var(--accent-ink)]"><I size={18} /></a>
              ))}
            </div>
            <div className="ct-anim mt-auto flex items-center gap-3 rounded-full bg-card px-5 py-3 text-sm">
              <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" /></span>
              آماده پذیرش پروژه جدید برای ماه آینده
            </div>
          </div>

          <form onSubmit={submit} className="ct-anim relative rounded-[2rem] border border-line bg-card p-8 md:p-12">
            <div className="text-sm text-muted">به چه خدمتی نیاز دارید؟</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <button type="button" key={s} onClick={() => setSvc(svc.includes(s) ? svc.filter((x) => x !== s) : [...svc, s])}
                  className={`rounded-full border px-4 py-2 text-sm transition-all ${svc.includes(s) ? "border-accent bg-accent text-[var(--accent-ink)]" : "border-line hover:border-accent"}`}>{s}</button>
              ))}
            </div>
            <div className="mt-8 grid gap-2 md:grid-cols-2 md:gap-8">
              <input required className={input} placeholder="نام شما" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required className={input} placeholder="شماره تماس" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <textarea rows={3} className={`${input} mt-2 resize-none`} placeholder="درباره پروژه‌تان بگویید..." value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
            <div className="mt-8 text-sm text-muted">بودجه تقریبی</div>
            <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
              {BUDGETS.map((b) => (
                <button type="button" key={b} onClick={() => setBudget(b)} className={`rounded-2xl border px-3 py-3 text-xs transition-all ${budget === b ? "border-accent text-accent" : "border-line text-muted hover:border-fg/30"}`}>{b}</button>
              ))}
            </div>
            <button type="submit" className="group mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-accent py-5 font-bold text-[var(--accent-ink)] transition-transform hover:scale-[1.02]">
              ارسال درخواست <Send size={18} className="transition-transform duration-500 group-hover:-translate-x-2 group-hover:-rotate-12" />
            </button>
            {sent && (
              <div className="ct-ok absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[2rem] bg-card/95 text-center backdrop-blur">
                <CheckCircle2 size={64} className="text-accent" />
                <div className="text-2xl font-black">درخواست شما ثبت شد!</div>
                <p className="text-muted">به‌زودی با شما تماس می‌گیرم ✦</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
