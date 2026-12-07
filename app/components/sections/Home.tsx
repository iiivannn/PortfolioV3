"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { usePreloader } from "../Providers";

import PatternWaves from "../ui/PatternWaves";

export default function Home() {
  const preloaderDone = usePreloader();

  useGSAP(() => {
    if (!preloaderDone) return;

    const tl = gsap.timeline();

    tl.fromTo(
      ".hero-annotation",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, ease: "power2.inOut", duration: 0.6 },
    );

    tl.fromTo(
      ".hero-title span",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.2, ease: "power3.inOut", duration: 1 },
      "<0.25",
    );

    tl.fromTo(
      ".hero-subtitle",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, ease: "power2.inOut", duration: 1 },
      "<0.35",
    );

    tl.fromTo(
      ".hero-cta .btn",
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, ease: "power2.inOut", duration: 1 },
      "<0.35",
    );

    gsap.fromTo(
      ".hero-portrait-wrap",
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 0.5, ease: "power2.out" },
    );

    gsap.to(".hero-portrait-glow", {
      opacity: () => gsap.utils.random(0.1, 0.32),
      scale: () => gsap.utils.random(0.75, 1.35),
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      repeatRefresh: true,
    });
  }, [preloaderDone]);

  return (
    <>
      <section className="hero-wrapper" id="home">
        {preloaderDone && (
          <PatternWaves
            className="hero-pattern-waves"
            preset="mesh"
            color="var(--color-text-primary)"
            backgroundColor="transparent"
            fade="edges"
            interactive
            cursorSize={50}
            cursorStrength={1}
            pattern="plus"
            wave="ripple"
            spacing={14}
            markSize={0.7}
            depth={0.95}
            light={0}
            shine={1}
            contrast={1.45}
            speed={0.4}
            scale={0.9}
            direction={320}
            opacity={1}
            fadeSize={0.5}
            characters=".:-=+*#%@"
            intro
            paused={false}
          />
        )}
        <div className="hero-content">
          <div className="hero-annotation">
            Data Analyst, Front-End Developer
          </div>
          <h1 className="hero-title">
            <span className="hero-first">Ivan</span>
            <span className="hero-last">Abillon</span>
          </h1>
          <p className="hero-subtitle">
            Finding the story in the data.
            <br />
            Enabling data-informed decisions.
          </p>
          <div className="hero-bottom">
            <div className="hero-cta">
              <a href="#works" className="btn btn-ghost">
                View Works
              </a>
              <a
                href="/resume/Ivan-Abillon-Data-Analyst-Resume.pdf"
                download="Ivan-Abillon-Data-Analyst-Resume.pdf"
                className="btn btn-primary"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
        <div className="hero-image-column">
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-glow-wrap" aria-hidden="true">
              <div className="hero-portrait-glow" />
            </div>
            <Image
              src="/portrait-transparent-bg.png"
              alt="Portrait of Ivan Abillon"
              fill
              priority
              loading="eager"
              sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) 320px, (max-width: 1199px) 340px, 360px"
              className="hero-portrait"
            />
            <Image
              src="/portrait-transparent-bg.png"
              alt=""
              fill
              aria-hidden="true"
              sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1023px) 320px, (max-width: 1199px) 340px, 360px"
              className="hero-portrait-blur"
            />
          </div>
        </div>
      </section>
    </>
  );
}
