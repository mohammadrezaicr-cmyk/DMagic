import Lenis from "lenis";
let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (instance = l);
export const scrollToId = (id: string) => {
  const el = document.querySelector(id) as HTMLElement | null;
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};
export const getLenis = () => instance;
