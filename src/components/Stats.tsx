import { useRef } from "react";
import { gsap } from "../lib/gsap";
import { useGsap } from "../lib/useGsap";

const D = [
  { v: 150, s: "+", t: "پروژه موفق" },
  { v: 120, s: "+", t: "مشتری راضی" },
  { v: 6, s: "", t: "سال تجربه" },
  { v: 98, s: "%", t: "رضایت مشتری" },
];
const fa = (n: number) => n.toLocaleString("fa-IR");

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, () => {
    gsap.utils.toArray<HTMLElement>(".st-num").forEach((el) => {
      const o = { v: 0 }, target = Number(el.dataset.v);
      gsap.to(o, { v: target, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => (el.textContent = fa(Math.round(o.v))) });
    });
    gsap.from(".st-item", { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } });
    gsap.from(".st-line", { scaleX: 0, transformOrigin: "right", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  });
  return (
    <section ref={ref} className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="st-line h-px bg-line" />
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {D.map((d, i) => (
          <div key={d.t} className={`st-item flex flex-col gap-2 px-4 py-12 ${i % 2 === 0 ? "" : "border-r border-line"} ${i > 0 ? "lg:border-r lg:border-line" : ""}`}>
            <div className="text-6xl font-black md:text-7xl">
              <span className="st-num" data-v={d.v}>۰</span><span className="text-accent">{d.s}</span>
            </div>
            <span className="text-muted">{d.t}</span>
          </div>
        ))}
      </div>
      <div className="st-line h-px bg-line" />
    </section>
  );
}
