import { motion, useReducedMotion } from "motion/react";
import {
  Briefcase,
  CalendarDays,
  MapPin,
  GraduationCap,
  Building2,
  CheckCircle,
} from "lucide-react";

import experiences from "../data/experience";

function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-28">

      <div className="max-w-6xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
            My professional journey
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Work <span className="text-blue-400">Experience</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-5">
            My professional experience across software, design,
            technology, and academic environments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-5 md:left-7 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-blue-500/30 to-transparent" />

          <div className="space-y-10">

            {experiences.map((experience, index) => {
              const Icon =
                experience.type === "Academic"
                  ? GraduationCap
                  : Briefcase;

              return (
                <motion.article
                  key={experience.id}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 30 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.6,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className="relative pl-10 sm:pl-14 md:pl-24"
                >

                  {/* Timeline Icon */}
                  <div className="absolute left-0 top-6 w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 rounded-full bg-slate-900 border border-blue-500/50 flex items-center justify-center text-blue-400">

                    <Icon size={23} />

                  </div>

                  {/* Experience Card */}
                  <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-5 md:p-8 hover:border-blue-500/40 transition-colors duration-300">

                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div>

                        <h3 className="text-xl md:text-2xl font-bold">
                          {experience.title}
                        </h3>

                        <div className="flex items-center gap-2 text-blue-400 font-medium mt-2">
                          <Building2 size={17} />
                          {experience.company}
                        </div>

                        <p className="text-slate-400 text-sm mt-2">
                          {experience.department}
                        </p>

                      </div>

                      <div className="flex flex-wrap gap-2">

                        <span className="px-3 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {experience.type}
                        </span>

                        {experience.status && (
                          <span className="px-3 py-1 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            {experience.status}
                          </span>
                        )}

                      </div>

                    </div>

                    {/* Date & Location */}
                    <div className="flex flex-wrap gap-5 mt-5 text-sm text-slate-400">

                      <div className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {experience.period}
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        {experience.location}
                      </div>

                    </div>

                    {/* Description */}
                    <p className="text-slate-300 leading-relaxed mt-6">
                      {experience.description}
                    </p>

                    {/* Responsibilities */}
                    <h4 className="font-semibold mt-6 mb-4">
                      {experience.status === "Incoming"
                        ? "Expected Responsibilities"
                        : "Key Responsibilities"}
                    </h4>

                    <ul className="space-y-3">

                      {experience.responsibilities.map((item) => (

                        <li
                          key={item}
                          className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed"
                        >

                          <CheckCircle
                            size={17}
                            className="text-blue-400 shrink-0 mt-0.5"
                          />

                          {item}

                        </li>

                      ))}

                    </ul>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mt-7">

                      {experience.skills.map((skill) => (

                        <span
                          key={skill}
                          className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-slate-300"
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Experience;