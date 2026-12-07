"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { usePreloader } from "../Providers";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const preloaderDone = usePreloader();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!preloaderDone) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 30%",
        },
      });

      tl.fromTo(
        ".portfolio-entry",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2", stagger: 0.2 },
      );
    },
    { scope: containerRef, dependencies: [preloaderDone] },
  );

  return (
    <section className="portfolio-section" id="portfolio" ref={containerRef}>
      <div className="portfolio-header">
        <span className="portfolio-section-label">Experience</span>
        <h2 className="portfolio-section-title">Portfolio</h2>
      </div>

      <div className="portfolio-timeline">
        <div className="portfolio-entry">
          <div className="portfolio-entry-info">
            <h3 className="portfolio-entry-role">Front-End Developer</h3>
            <p className="portfolio-entry-org">Two Miss Pink Place Inc.</p>
            <p className="portfolio-entry-description">
              Designed and built responsive websites with a focus on UI/UX, and
              developed AI-assisted pipelines to improve team workflow.
            </p>
          </div>
          <span className="portfolio-entry-period">Aug 2025 – July 2026</span>
        </div>

        <div className="portfolio-entry">
          <div className="portfolio-entry-info">
            <h3 className="portfolio-entry-role">Intern</h3>
            <p className="portfolio-entry-org">Analog Devices Inc.</p>
            <p className="portfolio-entry-description">
              Developed a Power BI dashboard supporting reporting and analysis
              for business teams, along with a C# .NET data extraction tool for
              monitoring equipment utilization.
            </p>
          </div>
          <span className="portfolio-entry-period">Feb 2025 – May 2025</span>
        </div>

        <div className="portfolio-entry">
          <div className="portfolio-entry-info">
            <h3 className="portfolio-entry-role">React Developer</h3>
            <p className="portfolio-entry-org">Freelance</p>
            <p className="portfolio-entry-description">
              Built React websites for freelance clients, translating business
              requirements into polished, functional results.
            </p>
          </div>
          <span className="portfolio-entry-period">Sept 2023 – March 2024</span>
        </div>

        <div className="portfolio-entry">
          <div className="portfolio-entry-info">
            <h3 className="portfolio-entry-role">
              Bachelor of Science in Computer Engineering
            </h3>
            <p className="portfolio-entry-org">
              De La Salle University – Dasmariñas
            </p>
            <p className="portfolio-entry-description">
              Studied software, hardware, databases, and system integration
              through coursework and projects.
            </p>
          </div>
          <span className="portfolio-entry-period">Aug 2021 – June 2025</span>
        </div>
      </div>
    </section>
  );
}
