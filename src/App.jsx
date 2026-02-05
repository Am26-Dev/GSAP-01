import "./App.css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { Hero } from "./components/Hero";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrollSmoother);

const App = () => {

  useGSAP(()=>{
    ScrollSmoother.create({
      smooth: 2,
      effects: true,
    });
  });

  const lenisRef = useRef();

  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    lenisRef.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
      lenis.off("scroll", ScrollTrigger.update);
    };
  }, []);

  return (
    <>
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <ReactLenis root options={{ autoRaf: true }} ref={lenisRef} />
        <Hero/>
      </div>
    </div>
    </>
    
  );
};

export default App;
