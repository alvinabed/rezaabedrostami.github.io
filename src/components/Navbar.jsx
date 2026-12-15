import { useState, useEffect, useRef } from "react";

import {
  Menu,
  X,
  Download,
  ArrowUp,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const [activeSection, setActiveSection] =
    useState("#home");

  const [showBackToTop, setShowBackToTop] =
    useState(false);

  const progressRef = useRef(null);

  const baseUrl = import.meta.env.BASE_URL;

  useEffect(() => {
    let frameId = null;

    function updateScroll() {
      const scrollTop = window.scrollY;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight -
          window.innerHeight,
        0
      );

      const progress =
        maxScroll > 0
          ? Math.min(scrollTop / maxScroll, 1)
          : 0;

      if (progressRef.current) {
        progressRef.current.style.transform =
          `scaleX(${progress})`;
      }

      setShowBackToTop(scrollTop > 700);

      let currentSection = "#home";

      for (const link of navLinks) {
        const section = document.getElementById(
          link.href.slice(1)
        );

        if (
          section &&
          section.getBoundingClientRect().top <= 160
        ) {
          currentSection = link.href;
        }
      }

      if (
        maxScroll > 0 &&
        scrollTop >= maxScroll - 3
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);

      frameId = null;
    }

    function handleScroll() {
      if (frameId === null) {
        frameId =
          window.requestAnimationFrame(updateScroll);
      }
    }

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    updateScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <>

      {/* Scroll Progress Bar */}

      <div
        ref={progressRef}
        className="scroll-progress"
        aria-hidden="true"
      />

      {/* Floating Navbar */}

      <header className="fixed top-4 left-0 right-0
      z-50 px-3 sm:px-6">

        <div className="premium-navbar
        max-w-7xl mx-auto">

          <nav
            aria-label="Main navigation"
            className="h-[72px] px-5 sm:px-7
            flex items-center justify-between gap-6"
          >

            {/* Logo */}

            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3"
            >

              <div className="w-10 h-10 rounded-xl
              bg-linear-to-br from-blue-600
              to-indigo-600 flex items-center
              justify-center font-bold shadow-lg">

                R

              </div>

              <span className="font-bold text-xl
              tracking-tight">

                REZA<span className="text-blue-400">.</span>

              </span>

            </a>

            {/* Desktop Navigation */}

            <div className="hidden xl:flex
            items-center gap-7">

              {navLinks.map((link) => (

                <a
                  key={link.href}
                  href={link.href}
                  aria-current={
                    activeSection === link.href
                      ? "location"
                      : undefined
                  }
                  className={`premium-nav-link ${
                    activeSection === link.href
                      ? "active"
                      : ""
                  }`}
                >

                  {link.name}

                </a>

              ))}

            </div>

            {/* Download CV */}

            <a
              href={`${baseUrl}CV.pdf`}
              download
              className="hidden xl:inline-flex
              items-center gap-2 px-5 py-3
              rounded-xl bg-blue-600
              hover:bg-blue-500 text-sm
              font-medium transition-colors"
            >

              <Download size={17} />

              Download CV

            </a>

            {/* Mobile Menu */}

            <button
              type="button"
              onClick={() =>
                setIsOpen((previous) => !previous)
              }
              aria-label={
                isOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="xl:hidden cursor-pointer
              text-slate-300 hover:text-white"
            >

              {isOpen
                ? <X size={27} />
                : <Menu size={27} />
              }

            </button>

          </nav>

          {/* Mobile Navigation */}

          <div
            id="mobile-menu"
            hidden={!isOpen}
            className="xl:hidden border-t
            border-white/10 px-6 py-6
            max-h-[calc(100dvh-7rem)]
            overflow-y-auto"
          >

            <div className="flex flex-col gap-5">

              {navLinks.map((link) => (

                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={
                    activeSection === link.href
                      ? "location"
                      : undefined
                  }
                  className={
                    activeSection === link.href
                      ? "text-blue-400 font-medium"
                      : "text-slate-300"
                  }
                >

                  {link.name}

                </a>

              ))}

              <a
                href={`${baseUrl}CV.pdf`}
                download
                onClick={() => setIsOpen(false)}
                className="premium-button mt-3"
              >

                <Download size={18} />

                Download CV

              </a>

            </div>

          </div>

        </div>

      </header>

      {/* Floating Back To Top */}

      {showBackToTop && (

        <a
          href="#home"
          aria-label="Back to top"
          className="fixed bottom-6 right-6
          z-40 w-12 h-12 rounded-2xl
          glass-panel text-blue-400
          hover:text-white flex items-center
          justify-center transition-colors"
        >

          <ArrowUp size={23} />

        </a>

      )}

    </>
  );
}

export default Navbar;