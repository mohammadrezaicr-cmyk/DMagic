import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = gsap.to(ref.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return <div ref={ref} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-right scale-x-0 bg-accent" />;
}
