import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, DrawSVGPlugin, SplitText, useGSAP);
  gsap.defaults({
    ease: "power3.out",
    duration: 0.9,
  });
}

export { gsap, ScrollTrigger, MorphSVGPlugin, DrawSVGPlugin, SplitText, useGSAP };
