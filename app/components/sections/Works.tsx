"use client";

import { useState, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, X, Maximize2 } from "lucide-react";
import { usePreloader } from "../Providers";

gsap.registerPlugin(ScrollTrigger);

type WorkCategory = "data-analytics" | "web-development";

const getThemeSrc = (darkSrc: string, lightSrc: string): string =>
  document.documentElement.classList.contains("light") ? lightSrc : darkSrc;

export default function Works() {
  const containerRef = useRef<HTMLElement>(null);
  const preloaderDone = usePreloader();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSrc, setActiveSrc] = useState("");
  const [activeTitle, setActiveTitle] = useState("");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] =
    useState<WorkCategory>("data-analytics");

  useGSAP(
    () => {
      if (!preloaderDone || !containerRef.current) return;

      const visibleCards = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(".work-card"),
      ).filter((card) => card.getClientRects().length > 0);

      if (!visibleCards.length) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 30%",
        },
      });

      timeline.fromTo(
        visibleCards,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [activeCategory, preloaderDone],
      revertOnUpdate: true,
    },
  );

  const selectCategory = (category: WorkCategory) => {
    setActiveCategory(category);
    setExpandedProject(null);
  };

  const toggleProjectDetails = (projectId: string) => {
    setExpandedProject((current) => (current === projectId ? null : projectId));
  };

  const openLightbox = (src: string, title: string) => {
    setActiveSrc(src);
    setActiveTitle(title);
    setIsOpen(true);
  };

  const closeLightbox = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).__lenis?.stop();
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).__lenis?.start();
      document.body.style.overflow = "";
      document.body.classList.remove("lightbox-open");
    };
  }, [isOpen]);

  return (
    <section className="works-section" id="works" ref={containerRef}>
      <div className="works-header">
        <span className="works-section-label">Projects</span>
        <h2 className="works-section-title">Featured Works</h2>
      </div>

      <div className="works-tabs" role="group" aria-label="Filter projects">
        <button
          className="works-tab"
          type="button"
          aria-pressed={activeCategory === "data-analytics"}
          onClick={() => selectCategory("data-analytics")}
        >
          Data Analytics
        </button>
        <button
          className="works-tab"
          type="button"
          aria-pressed={activeCategory === "web-development"}
          onClick={() => selectCategory("web-development")}
        >
          Web Development
        </button>
      </div>

      <div className="works-list" data-active-category={activeCategory}>
        <div
          className="works-project-group"
          data-project-category="data-analytics"
        >
          <article
            className="work-card"
            data-expanded={expandedProject === "analytics-project-01"}
          >
            <div className="work-info">
              <span className="work-number">01 / 03</span>
              <span className="work-category">Sales &amp; Demand</span>
              <div className="work-title-row">
                <h3 className="work-title">Coffee Sales Analysis</h3>
                <button
                  className="work-details-toggle"
                  type="button"
                  aria-label={
                    expandedProject === "analytics-project-01"
                      ? "Hide Coffee Sales Analysis details"
                      : "Show Coffee Sales Analysis details"
                  }
                  aria-expanded={expandedProject === "analytics-project-01"}
                  aria-controls="analytics-project-01-details"
                  onClick={() => toggleProjectDetails("analytics-project-01")}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="work-details" id="analytics-project-01-details">
                <div className="work-details-inner">
                  <p className="work-desc">
                    Examined a year of coffee shop activity (March 2024 to March
                    2025), covering 3,547 transactions and $112.25K in sales.
                    Used a Power BI star-schema semantic model with DAX measures
                    to break down sales by product, weekday, and hour of the
                    day.
                  </p>
                  <div className="work-tags">
                    <span className="work-tag">Power BI</span>
                    <span className="work-tag">DAX</span>
                    <span className="work-tag">Semantic Models</span>
                  </div>
                  <div className="work-links">
                    <a
                      href="https://github.com/ibanfall/Coffee-Sales-PBI-Analysis"
                      className="work-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Github Repository
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="work-image-panel"
              onClick={() =>
                openLightbox(
                  "/data-analytics-projects/coffee-dashboard-preview.jpg",
                  "Coffee Sales Analysis",
                )
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/data-analytics-projects/coffee-dashboard-preview.jpg"
                alt="Coffee sales dashboard preview"
              />
              <div className="work-image-overlay" />
            </div>
            <button
              className="work-view-btn"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(
                  "/data-analytics-projects/coffee-dashboard-preview.jpg",
                  "Coffee Sales Analysis",
                );
              }}
            >
              <Maximize2 size={10} />
              <span className="work-view-btn-label">View</span>
            </button>
          </article>
          <article
            className="work-card"
            data-expanded={expandedProject === "analytics-project-02"}
          >
            <div className="work-info">
              <span className="work-number">02 / 03</span>
              <span className="work-category">
                Product &amp; Discount Analysis
              </span>
              <div className="work-title-row">
                <h3 className="work-title">Chocolate Sales Analysis</h3>
                <button
                  className="work-details-toggle"
                  type="button"
                  aria-label={
                    expandedProject === "analytics-project-02"
                      ? "Hide Chocolate Sales Analysis details"
                      : "Show Chocolate Sales Analysis details"
                  }
                  aria-expanded={expandedProject === "analytics-project-02"}
                  aria-controls="analytics-project-02-details"
                  onClick={() => toggleProjectDetails("analytics-project-02")}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="work-details" id="analytics-project-02-details">
                <div className="work-details-inner">
                  <p className="work-desc">
                    Analyzed $102.57M in chocolate sales from 2022–2023,
                    comparing performance across products, countries, channels,
                    and discount bands. Cleaned the data in Excel and built an
                    interactive Tableau dashboard to present the findings.
                  </p>
                  <div className="work-tags">
                    <span className="work-tag">Tableau</span>
                    <span className="work-tag">Excel</span>
                  </div>
                  <div className="work-links">
                    <a
                      href="https://github.com/ibanfall/Chocolate-Sales-Tableau-Analysis"
                      className="work-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Github Repository
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="work-image-panel"
              onClick={() =>
                openLightbox(
                  "/data-analytics-projects/chocolate-analysis-preview.jpg",
                  "Chocolate Sales Analysis",
                )
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/data-analytics-projects/chocolate-analysis-preview.jpg"
                alt="Chocolate sales analysis preview"
              />
              <div className="work-image-overlay" />
            </div>
            <button
              className="work-view-btn"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(
                  "/data-analytics-projects/chocolate-analysis-preview.jpg",
                  "Chocolate Sales Analysis",
                );
              }}
            >
              <Maximize2 size={10} />
              <span className="work-view-btn-label">View</span>
            </button>
          </article>
          <article
            className="work-card"
            data-expanded={expandedProject === "analytics-project-03"}
          >
            <div className="work-info">
              <span className="work-number">03 / 03</span>
              <span className="work-category">Sales &amp; Profitability</span>
              <div className="work-title-row">
                <h3 className="work-title">Retail Sales Analysis</h3>
                <button
                  className="work-details-toggle"
                  type="button"
                  aria-label={
                    expandedProject === "analytics-project-03"
                      ? "Hide Retail Sales Analysis details"
                      : "Show Retail Sales Analysis details"
                  }
                  aria-expanded={expandedProject === "analytics-project-03"}
                  aria-controls="analytics-project-03-details"
                  onClick={() => toggleProjectDetails("analytics-project-03")}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="work-details" id="analytics-project-03-details">
                <div className="work-details-inner">
                  <p className="work-desc">
                    Used BigQuery SQL to analyze 4,200 cleaned retail orders
                    from 2020–2024. The dataset recorded ₹231.16M in sales and
                    ₹42.76M in profit, with analysis across products, regions,
                    discounts, customer segments, and returns.
                  </p>
                  <div className="work-tags">
                    <span className="work-tag">SQL</span>
                    <span className="work-tag">BigQuery</span>
                  </div>
                  <div className="work-links">
                    <a
                      href="https://github.com/ibanfall/Retail-Sales-SQL-Analysis"
                      className="work-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Github Repository
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="work-image-panel"
              onClick={() =>
                openLightbox(
                  "/data-analytics-projects/retail-dataset-preview.jpg",
                  "Retail Sales Analysis",
                )
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/data-analytics-projects/retail-dataset-preview.jpg"
                alt="Retail sales dataset preview"
              />
              <div className="work-image-overlay" />
            </div>
            <button
              className="work-view-btn"
              onClick={(e) => {
                e.stopPropagation();
                openLightbox(
                  "/data-analytics-projects/retail-dataset-preview.jpg",
                  "Retail Sales Analysis",
                );
              }}
            >
              <Maximize2 size={10} />
              <span className="work-view-btn-label">View</span>
            </button>
          </article>
        </div>
        <article
          className="work-card"
          data-project-category="web-development"
          data-expanded={expandedProject === "project-board"}
        >
          <div className="work-info">
            <span className="work-number">01 / 04</span>
            <span className="work-category">Task Manager</span>
            <div className="work-title-row">
              <h3 className="work-title">Project Board</h3>
              <button
                className="work-details-toggle"
                type="button"
                aria-label={
                  expandedProject === "project-board"
                    ? "Hide Project Board details"
                    : "Show Project Board details"
                }
                aria-expanded={expandedProject === "project-board"}
                aria-controls="project-board-details"
                onClick={() => toggleProjectDetails("project-board")}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="work-details" id="project-board-details">
              <div className="work-details-inner">
                <p className="work-desc">
                  Project Board is a full-stack Kanban-style task manager where
                  you track projects across four status stages: To Do, In
                  Progress, Complete, and Obsolete. It features drag-and-drop
                  reordering, activity logs per project, optional completion
                  rewards, and a persistent light/dark theme.
                </p>
                <div className="work-tags">
                  <span className="work-tag">Next.js</span>
                  <span className="work-tag">SCSS</span>
                  <span className="work-tag">TypeScript</span>
                  <span className="work-tag">PostgreSQL</span>
                  <span className="work-tag">Prisma</span>
                  <span className="work-tag">NextAuth</span>
                </div>
                <div className="work-links">
                  <a
                    href="https://the-project-board.vercel.app/"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Website
                  </a>
                  <a
                    href="https://github.com/iiivannn/Project-Board"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github Repository
                  </a>
                </div>
                <p className="work-quote">
                  &ldquo;Where projects stay organized and progress stays
                  visible.&rdquo;
                </p>
              </div>
            </div>
          </div>
          <div
            className="work-image-panel"
            onClick={() =>
              openLightbox(
                getThemeSrc(
                  "/web-dev-projects/project-board-preview-dark.webp",
                  "/web-dev-projects/project-board-preview-light.webp",
                ),
                "Project Board",
              )
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="work-img-dark"
              src="/web-dev-projects/project-board-preview-dark.webp"
              alt="Project Board screenshot"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="work-img-light"
              src="/web-dev-projects/project-board-preview-light.webp"
              alt="Project Board screenshot"
            />
            <div className="work-image-overlay" />
          </div>
          <button
            className="work-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              openLightbox(
                getThemeSrc(
                  "/web-dev-projects/project-board-preview-dark.webp",
                  "/web-dev-projects/project-board-preview-light.webp",
                ),
                "Project Board",
              );
            }}
          >
            <Maximize2 size={12} />
            <span className="work-view-btn-label">View</span>
          </button>
        </article>

        <article
          className="work-card"
          data-project-category="web-development"
          data-expanded={expandedProject === "notefixr"}
        >
          <div className="work-info">
            <span className="work-number">02 / 04</span>
            <span className="work-category">Notepad Application</span>
            <div className="work-title-row">
              <h3 className="work-title">NoteFixr</h3>
              <button
                className="work-details-toggle"
                type="button"
                aria-label={
                  expandedProject === "notefixr"
                    ? "Hide NoteFixr details"
                    : "Show NoteFixr details"
                }
                aria-expanded={expandedProject === "notefixr"}
                aria-controls="notefixr-details"
                onClick={() => toggleProjectDetails("notefixr")}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="work-details" id="notefixr-details">
              <div className="work-details-inner">
                <p className="work-desc">
                  NoteFixr is a full-stack note-taking app that transforms
                  disorganized notes into structured, actionable content. It
                  features a sidebar-based workspace with AI-powered tools and a
                  built-in chat prompt. Authentication is handled via NextAuth
                  and Google OAuth, ensuring a seamless and secure sign-in
                  experience.
                </p>
                <div className="work-tags">
                  <span className="work-tag">Next.js</span>
                  <span className="work-tag">SCSS</span>
                  <span className="work-tag">TypeScript</span>
                  <span className="work-tag">PostgreSQL</span>
                  <span className="work-tag">Prisma</span>
                  <span className="work-tag">NextAuth</span>
                  <span className="work-tag">Groq</span>
                  <span className="work-tag">Tiptap</span>
                </div>
                <div className="work-links">
                  <a
                    href="https://note-fixr.vercel.app/"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Website
                  </a>
                  <a
                    href="https://github.com/iiivannn/NoteFixr"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github Repository
                  </a>
                </div>
                <p className="work-quote">
                  &ldquo;Smart notes for busy minds.&rdquo;
                </p>
              </div>
            </div>
          </div>
          <div
            className="work-image-panel"
            onClick={() =>
              openLightbox(
                getThemeSrc(
                  "/web-dev-projects/notefixr-preview-dark.webp",
                  "/web-dev-projects/notefixr-preview-light.webp",
                ),
                "NoteFixr",
              )
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="work-img-dark"
              src="/web-dev-projects/notefixr-preview-dark.webp"
              alt="NoteFixr screenshot"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="work-img-light"
              src="/web-dev-projects/notefixr-preview-light.webp"
              alt="NoteFixr screenshot"
            />
            <div className="work-image-overlay" />
          </div>
          <button
            className="work-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              openLightbox(
                getThemeSrc(
                  "/web-dev-projects/notefixr-preview-dark.webp",
                  "/web-dev-projects/notefixr-preview-light.webp",
                ),
                "NoteFixr",
              );
            }}
          >
            <Maximize2 size={10} />
            <span className="work-view-btn-label">View</span>
          </button>
        </article>

        <article
          className="work-card"
          data-project-category="web-development"
          data-image-position="top"
          data-expanded={expandedProject === "cozy-grounds"}
        >
          <div className="work-info">
            <span className="work-number">03 / 04</span>
            <span className="work-category">Coffee Shop Website</span>
            <div className="work-title-row">
              <h3 className="work-title">Cozy Grounds</h3>
              <button
                className="work-details-toggle"
                type="button"
                aria-label={
                  expandedProject === "cozy-grounds"
                    ? "Hide Cozy Grounds details"
                    : "Show Cozy Grounds details"
                }
                aria-expanded={expandedProject === "cozy-grounds"}
                aria-controls="cozy-grounds-details"
                onClick={() => toggleProjectDetails("cozy-grounds")}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="work-details" id="cozy-grounds-details">
              <div className="work-details-inner">
                <p className="work-desc">
                  Cozy Grounds is a coffee shop landing page with interactive
                  product filtering, a blog section, a premium showcase, and
                  smooth scroll animations. Built with semantic HTML, CSS, and
                  vanilla JavaScript, it uses a mobile-first approach and is
                  designed to be accessible and user-friendly across all
                  devices.
                </p>
                <div className="work-tags">
                  <span className="work-tag">HTML5</span>
                  <span className="work-tag">CSS3</span>
                  <span className="work-tag">JavaScript</span>
                  <span className="work-tag">Responsive</span>
                  <span className="work-tag">Accessible</span>
                  <span className="work-tag">Semantic</span>
                </div>
                <div className="work-links">
                  <a
                    href="https://cozy-grounds.vercel.app/"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Website
                  </a>
                  <a
                    href="https://github.com/iiivannn/Coffee-Website"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github Repository
                  </a>
                </div>
                <p className="work-quote">
                  &ldquo;Built on solid grounds, crafted with warmth.&rdquo;
                </p>
              </div>
            </div>
          </div>
          <div
            className="work-image-panel"
            onClick={() =>
              openLightbox(
                "/web-dev-projects/cozy-grounds-preview.webp",
                "Cozy Grounds",
              )
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/web-dev-projects/cozy-grounds-preview.webp"
              alt="Cozy Grounds screenshot"
            />
            <div className="work-image-overlay" />
          </div>
          <button
            className="work-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              openLightbox(
                "/web-dev-projects/cozy-grounds-preview.webp",
                "Cozy Grounds",
              );
            }}
          >
            <Maximize2 size={10} />
            <span className="work-view-btn-label">View</span>
          </button>
        </article>

        <article
          className="work-card"
          data-project-category="web-development"
          data-image-position="top"
          data-expanded={expandedProject === "nexdrive"}
        >
          <div className="work-info">
            <span className="work-number">04 / 04</span>
            <span className="work-category">Electric Vehicle Dealership</span>
            <div className="work-title-row">
              <h3 className="work-title">NexDrive</h3>
              <button
                className="work-details-toggle"
                type="button"
                aria-label={
                  expandedProject === "nexdrive"
                    ? "Hide NexDrive details"
                    : "Show NexDrive details"
                }
                aria-expanded={expandedProject === "nexdrive"}
                aria-controls="nexdrive-details"
                onClick={() => toggleProjectDetails("nexdrive")}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="work-details" id="nexdrive-details">
              <div className="work-details-inner">
                <p className="work-desc">
                  NexDrive is a luxury electric vehicle dealership website built
                  to showcase and browse high-performance EVs. It features an
                  interactive vehicle catalog with brand filtering, a
                  touch-enabled carousel, detailed specs per model, a newsletter
                  subscription section, and scroll-triggered animations.
                </p>
                <div className="work-tags">
                  <span className="work-tag">HTML5</span>
                  <span className="work-tag">CSS3</span>
                  <span className="work-tag">JavaScript</span>
                  <span className="work-tag">ScrollReveal</span>
                  <span className="work-tag">Swiper.js</span>
                  <span className="work-tag">Responsive</span>
                  <span className="work-tag">Accessible</span>
                  <span className="work-tag">Semantic</span>
                </div>
                <div className="work-links">
                  <a
                    href="https://nexdrive-ev.vercel.app/"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Website
                  </a>
                  <a
                    href="https://github.com/iiivannn/Car-Website"
                    className="work-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Github Repository
                  </a>
                </div>
                <p className="work-quote">
                  &ldquo;Where performance meets electric innovation.&rdquo;
                </p>
              </div>
            </div>
          </div>
          <div
            className="work-image-panel"
            onClick={() =>
              openLightbox(
                "/web-dev-projects/nexdrive-preview.webp",
                "NexDrive",
              )
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/web-dev-projects/nexdrive-preview.webp"
              alt="NexDrive screenshot"
            />
            <div className="work-image-overlay" />
          </div>
          <button
            className="work-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              openLightbox(
                "/web-dev-projects/nexdrive-preview.webp",
                "NexDrive",
              );
            }}
          >
            <Maximize2 size={10} />
            <span className="work-view-btn-label">View</span>
          </button>
        </article>
      </div>

      <div
        className={`lightbox-overlay${isOpen ? " is-open" : ""}`}
        onClick={closeLightbox}
      >
        <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
          <div className="lightbox-meta">
            <span className="lightbox-title">{activeTitle}</span>
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={12} />
              Close
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {activeSrc && <img src={activeSrc} alt={activeTitle} />}
        </div>
      </div>
    </section>
  );
}
