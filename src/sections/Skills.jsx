import { motion, useReducedMotion } from "motion/react";

import {
  Code,
  Monitor,
  Palette,
  Brain,
  Database,
  Layers,
  Network,
  Wrench,
  Globe,
} from "lucide-react";

import skills from "../data/skills";

const iconMap = {
  code: Code,
  frontend: Monitor,
  design: Palette,
  research: Brain,
  database: Database,
  engineering: Layers,
  network: Network,
  tools: Wrench,
};

const colorMap = {
  code: "text-blue-400 bg-blue-500/10 border-blue-500/20",

  frontend:
    "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",

  design:
    "text-purple-400 bg-purple-500/10 border-purple-500/20",

  research:
    "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",

  database:
    "text-orange-400 bg-orange-500/10 border-orange-500/20",

  engineering:
    "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",

  network:
    "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",

  tools:
    "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

const languages = [
  {
    name: "Persian",
    level: "Native",
  },
  {
    name: "English",
    level: "Fluent",
  },
  {
    name: "Finnish",
    level: "Developing",
  },
];

function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-28 bg-slate-950/40"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="text-center mb-16"
        >

          <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
            My technical expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">

            Skills &{" "}

            <span className="text-blue-400">
              Technologies
            </span>

          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-5 leading-relaxed">
            A combination of technical, design, and research
            skills developed through academic projects,
            professional experience, and continuous learning.
          </p>

        </motion.div>

        {/* Skills Grid */}

        <div className="tilt-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {skills.map((category, index) => {

            const Icon = iconMap[category.icon] || Code;

            return (

              <motion.article
                key={category.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
                className="tilt-card group bg-slate-900 border border-white/10 rounded-2xl p-7 hover:border-blue-500/40 transition-colors duration-300"
              >

                {/* Category Icon */}

                <div
                  className={`w-14 h-14 rounded-xl border flex items-center justify-center mb-5 ${colorMap[category.icon]}`}
                >

                  <Icon size={28} />

                </div>

                {/* Category Title */}

                <h3 className="text-xl font-bold">

                  {category.title}

                </h3>

                {/* Description */}

                <p className="text-slate-400 text-sm leading-relaxed mt-3">

                  {category.description}

                </p>

                {/* Divider */}

                <div className="border-t border-white/10 my-5" />

                {/* Skills Tags */}

                <div className="flex flex-wrap gap-2">

                  {category.items.map((skill) => (

                    <span
                      key={skill}
                      className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-colors"
                    >

                      {skill}

                    </span>

                  ))}

                </div>

              </motion.article>

            );

          })}

        </div>

        {/* Languages */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mt-12 bg-slate-900 border border-white/10 rounded-2xl p-7 md:p-9"
        >

          <div className="flex items-center gap-3 mb-8">

            <Globe
              size={28}
              className="text-blue-400"
            />

            <h3 className="text-2xl font-bold">

              Language Skills

            </h3>

          </div>

          <div className="grid sm:grid-cols-3 gap-5">

            {languages.map((language) => (

              <div
                key={language.name}
                className="bg-white/5 border border-white/10 rounded-xl p-5"
              >

                <h4 className="text-lg font-semibold">

                  {language.name}

                </h4>

                <p className="text-blue-400 text-sm mt-2">

                  {language.level}

                </p>

              </div>

            ))}

          </div>

        </motion.div>

        {/* Continuous Learning */}

        <div className="mt-10 text-center">

          <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">

            I am continuously expanding my knowledge in
            software engineering, artificial intelligence,
            human–computer interaction, and modern web
            development technologies.

          </p>

        </div>

      </div>

    </section>
  );
}

export default Skills;