import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import Lenis from "lenis";
import NavbarActions from "./NavbarActions";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const NAV_ITEMS = [
  { id: "about", label: "About", hash: "#about" },
  { id: "work", label: "Work", hash: "#work" },
  { id: "contact", label: "Contact", hash: "#contact" },
] as const;

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (menuOpen) {
      menu.removeAttribute("inert");
    } else {
      menu.setAttribute("inert", "");
    }
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!isHome) {
      lenis?.destroy();
      lenis = null;
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis = new Lenis({
      duration: reduceMotion ? 0 : 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !reduceMotion,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });
    lenis.stop();

    let frame = 0;
    const raf = (time: number) => {
      lenis?.raf(time);
      ScrollTrigger.update();
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const onResize = () => {
      lenis?.resize();
      ScrollTrigger.update();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      lenis?.off("scroll", onLenisScroll);
      lenis?.destroy();
      lenis = null;
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let current = "";
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    lenis?.on("scroll", updateActiveSection);

    let retry = 0;
    const waitForSections = window.setInterval(() => {
      updateActiveSection();
      const ready = NAV_ITEMS.every((item) => document.getElementById(item.id));
      retry += 1;
      if (ready || retry > 25) {
        window.clearInterval(waitForSections);
      }
    }, 200);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      lenis?.off("scroll", updateActiveSection);
      window.clearInterval(waitForSections);
    };
  }, [isHome, location.key]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (menuRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (isHome) lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen, isHome]);

  const getNavOffset = () => {
    const nav = document.querySelector(".site-nav");
    if (!(nav instanceof HTMLElement)) return 96;
    return Math.round(nav.getBoundingClientRect().bottom + 12);
  };

  const scrollToSection = (hash: string) => {
    const target = document.querySelector(hash) as HTMLElement | null;
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = getNavOffset();
    if (lenis && window.innerWidth > 1024 && !reduceMotion) {
      lenis.scrollTo(target, { offset: -offset, duration: 1.5 });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    window.setTimeout(() => ScrollTrigger.update(), reduceMotion ? 0 : 400);
  };

  useEffect(() => {
    if (!isHome || !location.hash) return;

    let tries = 0;
    let timer = 0;

    const isTargetInPlace = (target: Element) => {
      const top = target.getBoundingClientRect().top;
      return top > -80 && top < 260;
    };

    const attemptScroll = () => {
      const target = document.querySelector(location.hash);
      const pageReady = Boolean(document.querySelector("main.main-active"));

      if (target && pageReady) {
        if (isTargetInPlace(target)) {
          ScrollTrigger.update();
          return;
        }
        scrollToSection(location.hash);
      }

      if (tries < 60) {
        tries += 1;
        timer = window.setTimeout(attemptScroll, 200);
      }
    };

    timer = window.setTimeout(attemptScroll, 200);
    return () => window.clearTimeout(timer);
  }, [isHome, location.hash, location.key]);

  const handleLogoClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (!isHome) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis && window.innerWidth > 1024 && !reduceMotion) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
    window.history.replaceState(null, "", "/");
  };

  const handleSectionClick = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    event.preventDefault();
    setMenuOpen(false);

    if (!isHome) {
      navigate(`/${hash}`);
      return;
    }

    scrollToSection(hash);
    window.history.replaceState(null, "", hash);
  };

  return (
    <>
      <header className={`site-nav header ${menuOpen ? "is-open" : ""}`}>
        <div className="site-nav-bar">
          <Link to="/" className="navbar-title" data-cursor="disable" onClick={handleLogoClick}>
            RVJ
          </Link>

          <nav className="site-nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`/${item.hash}`}
                className={activeSection === item.id ? "is-active" : ""}
                data-cursor="disable"
                onClick={(event) => handleSectionClick(event, item.hash)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-nav-end">
            <div className="site-nav-desktop-actions">
              <NavbarActions />
            </div>
            <div className="site-nav-mobile-actions">
              <NavbarActions showLabels={false} showCareer={false} />
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="nav-menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-nav-menu"
              data-cursor="disable"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <HiOutlineXMark aria-hidden="true" /> : <HiOutlineBars3 aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          ref={menuRef}
          id="site-nav-menu"
          className={`site-nav-menu ${menuOpen ? "is-open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <div className="site-nav-menu-inner">
            <nav aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`/${item.hash}`}
                  className={activeSection === item.id ? "is-active" : ""}
                  data-cursor="disable"
                  onClick={(event) => handleSectionClick(event, item.hash)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <NavbarActions onAction={() => setMenuOpen(false)} />
          </div>
        </div>
      </header>

      {isHome && (
        <>
          <div className="landing-circle1"></div>
          <div className="landing-circle2"></div>
          <div className="nav-fade"></div>
        </>
      )}
    </>
  );
};

export default Navbar;
