"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePreloader } from "../Providers";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function About() {
  const preloaderDone = usePreloader();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!preloaderDone) return;

      const splitAboutDesc = SplitText.create(".about-description", {
        type: "lines",
        mask: "lines",
      });

      gsap.fromTo(
        ".about-heading > span",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".about-heading",
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.from(splitAboutDesc.lines, {
        duration: 0.6,
        yPercent: 100,
        opacity: 0,
        stagger: 0.1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ".about-description",
          start: "top 80%",
        },
      });

      return () => {
        splitAboutDesc.revert();
      };
    },
    { scope: containerRef, dependencies: [preloaderDone] },
  );

  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-heading"
      ref={containerRef}
    >
      <div className="about-inner">
        <header className="about-header">
          <span className="about-index" aria-hidden="true">
            01
          </span>
          <span className="about-label">About</span>
        </header>
        <article className="about-body">
          <h2 className="about-heading" id="about-heading">
            <span className="about-heading-bold">A developer&apos;s eye.</span>
            <span className="about-heading-accent">
              An analyst&apos;s mindset.
            </span>
          </h2>
          <div className="about-copy">
            <p className="about-description about-description--lead">
              Greetings! I&apos;m Ivan, an aspiring data analyst transitioning
              from a background in front-end development.
            </p>
            <p className="about-description">
              With my professional experience in front-end development as well
              as back-end development through personal projects, , I&apos;ve
              built a solid technical foundation in creating industry-standard
              interfaces, troubleshooting technical problems, and translating
              business requirements into expected outputs. I&apos;m now
              expanding my expertise in data analytics, working with SQL, Excel,
              and Power BI/Tableau to clean, explore, analyze, and visualize
              data.
            </p>
            <p className="about-description">
              I value accuracy, reliability, and ownership in my work. Whether
              developing an interface or analyzing a dataset, I strive to
              deliver dependable results that provide meaningful insights and
              support informed, data-driven decisions.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
