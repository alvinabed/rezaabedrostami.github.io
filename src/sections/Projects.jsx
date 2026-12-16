import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Code,
  Palette,
  Brain,
  ExternalLink,
  ArrowRight,
  ChevronUp,
  Star,
  CalendarDays,
} from "lucide-react";

import projects from "../data/projects";
import FigmaShowcase from "../components/FigmaShowcase";
import WireframeGallery from "../components/WireframeGallery";
const categories = [
  "All Projects",
  "UI/UX Design",
  "Software Engineering",
  "AI & Research",
];

const categoryStyles = {
  "UI/UX Design": {
    icon: Palette,
    gradient: "from-purple-600/20 to-pink-500/10",
    color: "text-purple-400",
  },

  "Software Engineering": {
    icon: Code,
    gradient: "from-blue-600/20 to-cyan-500/10",
    color: "text-blue-400",
  },

  "AI & Research": {
    icon: Brain,
    gradient: "from-cyan-600/20 to-emerald-500/10",
    color: "text-cyan-400",
  },
};

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [expandedProject, setExpandedProject] =
    useState(null);

  const reduceMotion = useReducedMotion();
  const baseUrl = import.meta.env.BASE_URL;

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  function handleCategoryChange(category) {
    setActiveCategory(category);
    setExpandedProject(null);
  }

  function toggleProject(id) {
    setExpandedProject((current) =>
      current === id ? null : id
    );
  }

  return (
    <section id="projects" className="py-28">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <div className="text-center mb-12">

          <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
            My selected work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-blue-400">Projects</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-5 leading-relaxed">
            A collection of my work across software engineering,
            user experience design, and human–AI interaction research.
          </p>

        </div>

        {/* Category Filters */}

        <div className="flex flex-wrap justify-center gap-3 mb-14">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`px-5 py-3 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                activeCategory === category
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white/5 border-white/10 text-slate-400 hover:border-blue-500/50 hover:text-white"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Project Count */}

        <p
          aria-live="polite"
          className="text-slate-500 text-sm mb-6"
        >
          Showing {filteredProjects.length} projects
        </p>

        {/* Projects Grid */}

        <motion.div
          layout={!reduceMotion}
          className="projects-grid tilt-grid grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch"
        >

          <AnimatePresence>

            {filteredProjects.map((project) => {

              const style = categoryStyles[project.category];
              const Icon = style.icon;

              const isExpanded =
                expandedProject === project.id;

              return (

                <motion.article
                  layout={!reduceMotion}
                  key={project.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, scale: 0.95 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.95 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                  }}
                  className="project-card tilt-card group bg-slate-900 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/40 transition-colors h-full flex flex-col"
                >

                  {/* Project Image */}

                  <div
                    className={`relative h-52 bg-gradient-to-br ${style.gradient} flex items-center justify-center overflow-hidden`}
                  >

                    {project.image ? (

                      <img
                        src={`${baseUrl}${project.image}`}
                        alt={project.title}
                        loading="lazy"
                        className={`w-full h-full ${
                        project.title === "SohamStream"
                        ? "object-contain p-2"
                        : "object-cover object-center"
        }`}
                      />

                    ) : (

                      <div className="flex flex-col items-center gap-4">

                        <Icon
                          size={64}
                          className={`${style.color} motion-safe:group-hover:scale-110 transition-transform duration-300`}
                        />

                        <span className="text-slate-400 text-sm">
                          {project.category}
                        </span>

                      </div>

                    )}

                    {/* Featured Badge */}

                    {project.featured && (

                      <span className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/90 border border-white/10 rounded-full text-xs text-yellow-400">

                        <Star size={13} />

                        Featured

                      </span>

                    )}

                    {/* Status Badge */}

                    <span
                      className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs bg-slate-950/90 border border-white/10 ${
                        project.status === "Ongoing"
                          ? "text-yellow-400"
                          : "text-green-400"
                      }`}
                    >

                      {project.status}

                    </span>

                  </div>

                  {/* Project Content */}

                  <div
                     className="project-card-content p-6 flex flex-col flex-1"
                      tabIndex={0}
                >

                    <div className="flex items-center justify-between gap-2 text-xs mb-3">

                      <span className={style.color}>
                        {project.type}
                      </span>

                      <span className="flex items-center gap-1.5 text-slate-500">

                        <CalendarDays size={14} />

                        {project.year}

                      </span>

                    </div>

                    <h3 className="text-xl font-bold leading-relaxed">
                      {project.title}
                    </h3>

                    <p className="text-blue-400 text-sm mt-2">
                      {project.subtitle}
                    </p>

                    <p className="text-slate-400 text-sm leading-relaxed mt-4">
                      {project.description}
                    </p>

                    {/* Project Video */}

          {project.video && (
          <div className="project-video-showcase">

          <div className="project-video-header">

              <div className="project-video-indicator" />

               <span>PROJECT SHOWCASE</span>

              <span className="project-video-label">
        DEMO
      </span>

    </div>

              <div className="project-video-container">

            <video
            controls
            playsInline
             preload="metadata"
             aria-label={`${project.title} project demonstration`}
             className="project-video-player"
      >

        <source
          src={`${baseUrl}${project.video}`}
          type="video/mp4"
        />

        Your browser does not support video playback.

      </video>

    </div>

    <div className="project-video-caption">

      <span className="project-video-dot" />

      Product Design & Interactive Prototype

    </div>

  </div>
)}
{/* Figma Interactive Prototypes */}

{project.prototypes?.length > 0 && (
  <FigmaShowcase
    prototypes={project.prototypes}
    projectTitle={project.title}
  />
)}
{/* Admin Wireframes Gallery */}

{project.wireframes?.length > 0 && (
  <WireframeGallery
    wireframes={project.wireframes}
    projectTitle={project.title}
  />
)}

                    {/* Technologies */}

                    <div className="flex flex-wrap gap-2 mt-5">

                      {project.technologies.map((technology) => (

                        <span
                          key={technology}
                          className="px-3 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10 text-slate-300"
                        >

                          {technology}

                        </span>

                      ))}

                    </div>

                    {/* Project Links */}

                    <div className="flex flex-wrap gap-3 mt-auto pt-6">

                      {project.github && (

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:border-blue-500 hover:text-blue-400 transition-colors"
                        >

                          <Code size={16} />

                          GitHub

                        </a>

                      )}

                      {project.demo && (

                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-sm text-slate-300 hover:border-blue-500 hover:text-blue-400 transition-colors"
                        >

                          <ExternalLink size={16} />

                          Project Website

                        </a>

                      )}

                    </div>

                    {/* Case Study Button */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`case-study-${project.id}`}
                      onClick={() => toggleProject(project.id)}
                      className="w-full flex items-center justify-between gap-2 bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white rounded-xl px-4 py-3 mt-6 transition-colors cursor-pointer"
                    >

                      {isExpanded
                        ? "Close Case Study"
                        : "View Case Study"}

                      {isExpanded
                        ? <ChevronUp size={18} />
                        : <ArrowRight size={18} />
                      }

                    </button>

                    {/* Expanded Case Study */}

                    <AnimatePresence>

                      {isExpanded && (

                        <motion.div
                          id={`case-study-${project.id}`}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                          }}
                          className="overflow-hidden"
                        >

                          <div className="border-t border-white/10 mt-6 pt-6 space-y-6">

                            <div>

                              <h4 className="font-semibold text-blue-400 mb-2">
                                The Problem
                              </h4>

                              <p className="text-sm text-slate-400 leading-relaxed">
                                {project.problem}
                              </p>

                            </div>

                            <div>

                              <h4 className="font-semibold text-blue-400 mb-2">
                                My Approach
                              </h4>

                              <p className="text-sm text-slate-400 leading-relaxed">
                                {project.approach}
                              </p>

                            </div>

                            <div>

                              <h4 className="font-semibold text-blue-400 mb-2">
                                Outcome
                              </h4>

                              <p className="text-sm text-slate-400 leading-relaxed">
                                {project.outcome}
                              </p>

                            </div>

                          </div>

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </div>

                </motion.article>

              );

            })}

          </AnimatePresence>

        </motion.div>

        {/* GitHub Profile Button */}

        <div className="text-center mt-14">

          <a
            href="https://github.com/alvinabed"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/15 bg-white/5 hover:border-blue-500 hover:text-blue-400 rounded-xl font-medium transition-colors"
          >

            <Code size={21} />

            View More on GitHub

            <ExternalLink size={17} />

          </a>

        </div>

      </div>

    </section>
  );
}

export default Projects;