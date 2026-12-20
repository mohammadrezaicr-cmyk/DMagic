import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap";
import { setLenis, getLenis } from "./lib/lenis";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Statement from "./components/Statement";
import About from "./components/About";
import Process from "./components/Process";
import Works from "./components/Works";
import Showcase from "./components/Showcase";
import Skills from "./components/Skills";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    setLenis(lenis);
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { gsap.ticker.remove(raf); lenis.destroy(); setLenis(null); window.removeEventListener("load", onLoad); };
  }, []);

  const done = () => {
    setReady(true);
    getLenis()?.start();
    setTimeout(() => ScrollTrigger.refresh(), 300);
  };

  return (
    <div className="grain">
      <Preloader onDone={done} />
      <Cursor />
      <ScrollProgress />
      <Navbar ready={ready} />
      <main className="overflow-x-clip">
        <Hero ready={ready} />
        <Marquee items={["طراحی سایت", "ریدیزاین", "پشتیبانی وردپرس", "فروشگاه اینترنتی", "بهینه‌سازی سرعت", "سئو فنی"]} tilt={-2} />
        <Services />
        <Stats />
        <Statement />
        <About />
        <Marquee items={["WordPress", "Elementor", "GSAP", "Figma", "WooCommerce", "UI/UX"]} tilt={2} variant="dark" />
        <Process />
        <Works />
        <Showcase />
        <Skills />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
