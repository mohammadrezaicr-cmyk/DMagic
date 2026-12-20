import { useRef, type ReactNode, type MouseEvent } from "react";
import { gsap } from "../lib/gsap";

export function SplitWords({ text, className = "", wordClass = "" }: { text: string; className?: string; wordClass?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="word-mask">
          <span className={`sw ${wordClass}`}>{w}</span>
          {i < text.split(" ").length - 1 && "\u00a0"}
        </span>
      ))}
    </span>
  );
}

export function SectionTag({ en, fa, center = false }: { en: string; fa: string; center?: boolean }) {
  return (
    <div className={`reveal-tag mb-12 flex flex-col gap-3 ${center ? "items-center text-center" : ""}`}>
      <div className="flex items-center gap-3 text-accent">
        <span className="h-px w-10 bg-accent" />
        <span className="font-display text-sm uppercase tracking-[0.3em]">{en}</span>
      </div>
      <h2 className="text-4xl font-black leading-tight md:text-6xl">
        <SplitWords text={fa} />
      </h2>
    </div>
  );
}

export function Magnetic({ children, className = "", strength = 0.35 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.5, ease: "power3.out" });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.4)" });
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`inline-block ${className}`} data-cursor="hover">
      {children}
    </div>
  );
}

export function Btn({ children, variant = "solid", onClick, type = "button" }: { children: ReactNode; variant?: "solid" | "ghost"; onClick?: () => void; type?: "button" | "submit" }) {
  return (
    <Magnetic>
      <button
        type={type}
        onClick={onClick}
        className={`group relative overflow-hidden rounded-full px-7 py-4 text-sm font-bold transition-colors duration-500 ${
          variant === "solid" ? "bg-accent text-[var(--accent-ink)]" : "border border-line text-fg hover:text-[var(--accent-ink)]"
        }`}
      >
        <span className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0 ${variant === "solid" ? "bg-fg" : "bg-accent"}`} />
        <span className={`relative z-10 flex items-center gap-2 ${variant === "solid" ? "group-hover:text-bg" : ""}`}>{children}</span>
      </button>
    </Magnetic>
  );
}
