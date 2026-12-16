import { motion, useReducedMotion } from "motion/react";

import {
  Code,
  Palette,
  Brain,
  ArrowRight,
  Download,
  MapPin,
  GraduationCap,
  ExternalLink,
  ChevronDown,
} from "lucide-react";

function Hero() {
  const reduceMotion = useReducedMotion();
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section
      id="home"
      className="premium-hero relative min-h-screen
      flex items-center overflow-hidden pt-36 pb-24"
    >

      <div className="max-w-7xl mx-auto px-6 w-full
      grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="min-w-0"
        >

          {/* Availability */}

          <div className="inline-flex items-center gap-3
          rounded-full border border-emerald-500/20
          bg-emerald-500/5 px-4 py-2 mb-9">

            <span className="relative flex w-2.5 h-2.5">

              <span className="absolute w-full h-full
              rounded-full bg-emerald-400 opacity-75
              motion-safe:animate-ping" />

              <span className="relative w-2.5 h-2.5
              rounded-full bg-emerald-400" />

            </span>

            <span className="text-xs sm:text-sm
            text-emerald-400 font-medium">

              Available for Summer 2027

            </span>

          </div>

          {/* Introduction */}

          <p className="text-slate-400 font-medium
          tracking-[0.2em] uppercase text-xs mb-5">

            Hello, I'm

          </p>

          <h1
            className="text-4xl sm:text-5xl xl:text-6xl
            font-bold leading-[1.12]"
            style={{ overflowWrap: "anywhere" }}
          >

            Mohammadreza

            <br />

            <span className="premium-gradient-text">
              Abedrostami
            </span>

          </h1>

          <h2 className="text-xl md:text-2xl
          font-medium text-slate-200 mt-7 leading-relaxed">

            Engineering software.

            <br />

            Designing experiences.

            <br />

            <span className="text-blue-400">

              Exploring human–AI collaboration.

            </span>

          </h2>

          <p className="text-slate-400 leading-relaxed
          mt-6 max-w-xl text-base">

            I combine software engineering, user experience
            design, and human–AI interaction research to
            explore and build intelligent, human-centred
            digital solutions.

          </p>

          {/* Location and University */}

          <div className="flex flex-wrap gap-5 mt-7
          text-slate-400 text-sm">

            <div className="flex items-center gap-2">

              <MapPin
                size={17}
                className="text-cyan-400"
              />

              Based in Finland

            </div>

            <div className="flex items-center gap-2">

              <GraduationCap
                size={19}
                className="text-cyan-400"
              />

              LUT University

            </div>

          </div>

          {/* Action Buttons */}

          <div className="flex flex-col sm:flex-row
          flex-wrap gap-4 mt-9">

            <a
              href="#projects"
              className="premium-button"
            >

              Explore My Work

              <ArrowRight size={19} />

            </a>

            <a
              href={`${baseUrl}CV.pdf`}
              download
              className="secondary-button"
            >

              <Download size={19} />

              Download CV

            </a>

          </div>

          {/* Social Links */}

          <div className="flex flex-wrap items-center
          gap-7 mt-8">

            <a
              href="https://github.com/alvinabed"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm
              text-slate-400 hover:text-white
              transition-colors"
            >

              GitHub

              <ExternalLink size={14} />

            </a>

            <a
              href="https://linkedin.com/in/mohammadreza-abedrostami-7ba619168"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm
              text-slate-400 hover:text-white
              transition-colors"
            >

              LinkedIn

              <ExternalLink size={14} />

            </a>

            <a
              href="#contact"
              className="text-sm text-slate-400
              hover:text-white transition-colors"
            >

              Get in Touch

            </a>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.92 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="relative min-w-0"
        >

          {/* Orbit System */}

          <div className="orbit-system">

            <div
              className="orbit-ring orbit-ring-1"
              aria-hidden="true"
            />

            <div
              className="orbit-ring orbit-ring-2"
              aria-hidden="true"
            />

            <div
              className="orbit-ring orbit-ring-3"
              aria-hidden="true"
            />

            {/* Rotating Light */}

            <div
              className="orbit-rotator"
              aria-hidden="true"
            >

              <div className="orbit-dot" />

            </div>

            {/* Personal Identity */}

            <div className="orbit-core">

              <span className="premium-gradient-text
              text-4xl sm:text-5xl font-bold">

                <img
                  src={`${import.meta.env.BASE_URL}images/profile.jpg`}
                  alt="Mohammadreza Abedrostami"
                  className="hero-profile-image"
              />

              </span>

              <span className="text-slate-400
              text-[9px] sm:text-xs tracking-widest mt-2">

                REZA

              </span>

            </div>

            {/* Software Node */}

            <div className="orbit-node orbit-software">

              <Code
                size={30}
                className="text-blue-400"
              />

              <span className="text-sm font-medium">

                Software Engineering

              </span>

            </div>

            {/* Design Node */}

            <div className="orbit-node orbit-design">

              <Palette
                size={30}
                className="text-violet-400"
              />

              <span className="text-sm font-medium">

                UI/UX Design

              </span>

            </div>

            {/* Research Node */}

            <div className="orbit-node orbit-ai">

              <Brain
                size={30}
                className="text-cyan-400"
              />

              <span className="text-sm font-medium">

                Human–AI

              </span>

            </div>

          </div>

          {/* Academic Information */}

          <div className="grid grid-cols-2 gap-4
          max-w-md mx-auto">

            <div className="glass-panel rounded-2xl
            p-5 text-center">

              <p className="text-xs text-slate-400
              uppercase tracking-widest">

                Academic GPA

              </p>

              <p className="text-3xl font-bold
              text-blue-400 mt-2">

                4.52

                <span className="text-sm
                text-slate-400">

                  /5

                </span>

              </p>

            </div>

            <a
              href="#research"
              className="glass-panel rounded-2xl
              p-5 text-center hover:border-cyan-400/40
              transition-colors"
            >

              <p className="text-xs text-slate-400
              uppercase tracking-widest">

                Research Project

              </p>

              <p className="text-3xl font-bold
              text-cyan-400 mt-2">

                CATCH

              </p>

            </a>

          </div>

          <p className="text-center text-slate-500
          text-xs tracking-[0.2em] uppercase mt-7">

            Engineering · Design · Research

          </p>

        </motion.div>

      </div>

      {/* Scroll Indicator */}

      <a
        href="#about"
        aria-label="Scroll to About Me"
        className="absolute bottom-5 left-1/2
        -translate-x-1/2 text-slate-500
        hover:text-blue-400 transition-colors"
      >

        <ChevronDown
          size={28}
          className="motion-safe:animate-bounce"
        />

      </a>

    </section>
  );
}

export default Hero;