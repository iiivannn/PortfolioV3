"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "next-themes";
import { SplitText } from "gsap/SplitText";
import { usePreloader } from "../Providers";

import { Moon, Sun } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

const navLinks = ["Home", "Works", "Portfolio", "Contact"];
const subscribeToMount = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(false);
  const lastScrollDirectionRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const hasMounted = useSyncExternalStore(
    subscribeToMount,
    getClientSnapshot,
    getServerSnapshot,
  );
  const { resolvedTheme, setTheme } = useTheme();
  const preloaderDone = usePreloader();

  useGSAP(
    () => {
      if (!preloaderDone) return;

      lastScrollDirectionRef.current = 0;
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          if (
            isOpenRef.current ||
            self.direction === 0 ||
            self.direction === lastScrollDirectionRef.current
          ) {
            return;
          }
          lastScrollDirectionRef.current = self.direction;
          gsap.to(navRef.current, {
            y: self.direction === 1 ? "-160%" : "0%",
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });

      const cleanupHoverListeners: Array<() => void> = [];

      document.querySelectorAll(".navbar-link").forEach((link) => {
        const original = link.querySelector(".original");
        const clone = link.querySelector(".clone");
        if (!original || !clone) return;

        const splitOriginal = SplitText.create(original, { type: "chars" });
        const splitClone = SplitText.create(clone, { type: "chars" });

        const tl = gsap.timeline({ paused: true });

        tl.to(splitOriginal.chars, {
          yPercent: -100,
          stagger: { each: 0.02, from: "start" },
          duration: 0.4,
          ease: "power2.inOut",
        });
        tl.to(
          splitClone.chars,
          {
            yPercent: -100,
            stagger: { each: 0.02, from: "start" },
            duration: 0.4,
            ease: "power2.inOut",
          },
          0,
        );

        const handleMouseEnter = () => tl.play();
        const handleMouseLeave = () => tl.reverse();
        link.addEventListener("mouseenter", handleMouseEnter);
        link.addEventListener("mouseleave", handleMouseLeave);
        cleanupHoverListeners.push(() => {
          link.removeEventListener("mouseenter", handleMouseEnter);
          link.removeEventListener("mouseleave", handleMouseLeave);
          tl.kill();
          splitOriginal.revert();
          splitClone.revert();
        });
      });

      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3" },
      );

      return () => {
        cleanupHoverListeners.forEach((cleanup) => cleanup());
      };
    },
    { scope: navRef, dependencies: [preloaderDone] },
  );

  const handleThemeToggle = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };
  const lightThemeSelected = hasMounted && resolvedTheme === "light";
  const darkThemeSelected = hasMounted && resolvedTheme === "dark";

  const toggleMenu = (open: boolean) => {
    isOpenRef.current = open;
    setIsOpen(open);

    if (!open) {
      lastScrollDirectionRef.current = 0;
      gsap.to(navRef.current, { y: "0%" });
    }

    const drawer = drawerRef.current;
    const backdrop = backdropRef.current;
    const lines = burgerRef.current?.querySelectorAll<HTMLElement>(".line");
    const drawerLinks = drawer?.querySelectorAll<HTMLElement>(
      ".navbar-drawer-link",
    );

    if (lines?.length === 3) {
      const [top, middle, bottom] = Array.from(lines);
      gsap.set(lines, { transformOrigin: "50% 50%" });
      gsap.killTweensOf([top, middle, bottom]);

      const iconTimeline = gsap.timeline();
      if (open) {
        iconTimeline
          .to(top, { y: 7, duration: 0.26, ease: "power2.inOut" })
          .to(bottom, { y: -7, duration: 0.26, ease: "power2.inOut" }, "<")
          .to(middle, {
            scaleX: 0,
            autoAlpha: 0,
            duration: 0.12,
            ease: "power2.in",
          })
          .to(top, { rotation: 45, duration: 0.24, ease: "power2.out" }, "<")
          .to(
            bottom,
            { rotation: -45, duration: 0.24, ease: "power2.out" },
            "<",
          );
      } else {
        iconTimeline
          .to([top, bottom], {
            rotation: 0,
            duration: 0.16,
            ease: "power2.inOut",
          })
          .to([top, bottom], {
            y: 0,
            duration: 0.16,
            ease: "power2.out",
          })
          .to(
            middle,
            { scaleX: 1, autoAlpha: 1, duration: 0.12, ease: "power2.out" },
            "<",
          );
      }
    }

    if (!drawer || !backdrop || !drawerLinks) return;

    gsap.killTweensOf([drawer, backdrop, ...Array.from(drawerLinks)]);
    if (open) gsap.set(backdrop, { pointerEvents: "auto" });

    const menuTimeline = gsap.timeline({
      onComplete: () => {
        if (!open) gsap.set(backdrop, { pointerEvents: "none" });
      },
    });

    menuTimeline
      .to(
        drawer,
        {
          x: open ? "0%" : "-110%",
          duration: open ? 0.55 : 0.42,
          ease: open ? "power3.out" : "power2.in",
        },
        0,
      )
      .to(
        backdrop,
        {
          opacity: open ? 1 : 0,
          duration: open ? 0.35 : 0.3,
          ease: open ? "power2.out" : "power2.in",
        },
        0,
      );

    if (open) {
      menuTimeline.fromTo(
        drawerLinks,
        { x: -12, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.3,
          stagger: 0.06,
          ease: "power2.out",
        },
        0.18,
      );
    } else {
      menuTimeline.to(
        drawerLinks,
        {
          x: -8,
          autoAlpha: 0,
          duration: 0.14,
          stagger: 0.025,
          ease: "power1.in",
        },
        0,
      );
    }
  };

  const scrollToLink = (link: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenis = (window as any).__lenis;
    if (link.toLowerCase() === "home") {
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.getElementById(link.toLowerCase());
    if (target && lenis) {
      lenis.scrollTo(target);
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string,
  ) => {
    e.preventDefault();
    scrollToLink(link);
  };

  const handleDrawerLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string,
  ) => {
    e.preventDefault();
    toggleMenu(false);
    scrollToLink(link);
  };

  return (
    <>
      <header ref={navRef} className={`navbar${isOpen ? " is-open" : ""}`}>
        <button
          ref={burgerRef}
          className="navbar-burger"
          onClick={() => toggleMenu(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg
            className="burger-icon"
            viewBox="0 0 18 16"
            aria-hidden="true"
            focusable="false"
          >
            <rect className="line" x="0" y="0" width="18" height="2" rx="1" />
            <rect className="line" x="0" y="7" width="18" height="2" rx="1" />
            <rect className="line" x="0" y="14" width="18" height="2" rx="1" />
          </svg>
        </button>

        <div className="navbar-logo">IVAN ABILLON</div>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="navbar-link"
              onClick={(e) => handleNavLinkClick(e, link)}
            >
              <span className="original">{link}</span>
              <span className="clone">{link}</span>
            </a>
          ))}
        </nav>

        <button
          className="navbar-theme"
          onClick={handleThemeToggle}
          aria-label={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} theme`}
          title={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} theme`}
        >
          <div className="icon-container">
            <Sun />
            <Moon />
          </div>
        </button>
      </header>

      <div ref={drawerRef} className="navbar-drawer" aria-hidden={!isOpen}>
        <nav className="navbar-drawer-links" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="navbar-drawer-link"
              onClick={(e) => handleDrawerLinkClick(e, link)}
            >
              {link}
            </a>
          ))}
        </nav>
        <div
          className="navbar-drawer-theme"
          role="group"
          aria-label="Color theme"
        >
          <button
            className={`navbar-drawer-mode${lightThemeSelected ? " is-active" : ""}`}
            onClick={() => setTheme("light")}
            aria-pressed={lightThemeSelected}
          >
            Light
          </button>
          <button
            className={`navbar-drawer-mode${darkThemeSelected ? " is-active" : ""}`}
            onClick={() => setTheme("dark")}
            aria-pressed={darkThemeSelected}
          >
            Dark
          </button>
        </div>
      </div>

      <div
        ref={backdropRef}
        className="navbar-backdrop"
        onClick={() => toggleMenu(false)}
        aria-hidden="true"
      />
    </>
  );
}
