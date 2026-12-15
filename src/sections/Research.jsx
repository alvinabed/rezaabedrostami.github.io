import { motion, useReducedMotion } from "motion/react";

import {
  Brain,
  GraduationCap,
  CalendarDays,
  ArrowRight,
  BookOpen,
  Target,
  Users,
  Layers,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

import research from "../data/research";

const objectiveIcons = [Layers, Brain, Users, Target];

function Research() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="research" className="py-28 bg-slate-950/40">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="text-center mb-16"
        >

          <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
            Academic & Scientific Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Research <span className="text-blue-400">Experience</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-5">
            Exploring the intersection of artificial intelligence,
            human–computer interaction, and intelligent decision-making.
          </p>

        </motion.div>

        {/* Main Research Card */}

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="relative overflow-hidden bg-slate-900 border border-blue-500/25 rounded-3xl p-6 md:p-10"
        >

          {/* Background Glow */}

          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative">

            {/* Project Header */}

            <div className="flex flex-wrap justify-between items-start gap-5">

              <div>

                <div className="inline-flex items-center gap-2 text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full text-sm mb-5">

                  <span className="w-2 h-2 rounded-full bg-green-400 motion-safe:animate-pulse" />

                  {research.status}

                </div>

                <h3 className="text-4xl md:text-5xl font-bold text-blue-400">
                  {research.project}
                </h3>

                <p className="text-slate-300 text-lg mt-3 max-w-2xl">
                  {research.fullName}
                </p>

              </div>

              <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">

                <Brain size={42} className="text-blue-400" />

              </div>

            </div>

            {/* Thesis Information */}

            <div className="border-t border-white/10 mt-8 pt-8">

              <p className="text-blue-400 text-sm font-medium mb-3">
                {research.role}
              </p>

              <h4 className="text-2xl md:text-3xl font-semibold leading-relaxed max-w-4xl">
                {research.title}
              </h4>

              <div className="flex flex-wrap gap-6 text-slate-400 text-sm mt-5">

                <div className="flex items-center gap-2">

                  <GraduationCap size={19} />

                  {research.university}

                </div>

                <div className="flex items-center gap-2">

                  <CalendarDays size={17} />

                  {research.period}

                </div>

              </div>

              <p className="text-slate-400 leading-relaxed mt-6 max-w-4xl">
                {research.description}
              </p>

            </div>

            {/* Supervisors */}

            <div className="mt-10">

              <h4 className="text-lg font-semibold mb-5 flex items-center gap-2">

                <Users size={20} className="text-blue-400" />

                Research Supervisors

              </h4>

              <div className="grid md:grid-cols-2 gap-4">

                {research.supervisors.map((supervisor) => (

                  <div
                    key={supervisor.name}
                    className="bg-white/5 border border-white/10 rounded-xl p-5"
                  >

                    <p className="font-semibold text-lg">
                      {supervisor.name}
                    </p>

                    <p className="text-slate-400 text-sm mt-2">
                      {supervisor.role}
                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* Research Website */}

            <a
              href={research.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-medium mt-8 transition-colors"
            >

              Visit CATCH Project

              <ExternalLink size={17} />

            </a>

          </div>

        </motion.div>

        {/* Research Objectives */}

        <div className="mt-16">

          <h3 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">

            <Target className="text-blue-400" />

            Research Objectives

          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {research.objectives.map((objective, index) => {

              const Icon = objectiveIcons[index] || Target;

              return (

                <motion.div
                  key={objective.title}
                  initial={
                    reduceMotion ? false : { opacity: 0, y: 25 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : index * 0.1,
                  }}
                  className="bg-slate-900 border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-colors"
                >

                  <div className="w-12 h-12 bg-blue-500/10 text-blue-400 flex items-center justify-center rounded-xl mb-5">

                    <Icon size={25} />

                  </div>

                  <h4 className="font-semibold text-lg mb-3">
                    {objective.title}
                  </h4>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {objective.description}
                  </p>

                </motion.div>

              );

            })}

          </div>

        </div>

        {/* Methodology & Research Interests */}

        <div className="grid lg:grid-cols-2 gap-8 mt-12">

          {/* Methodology */}

          <div className="bg-slate-900 border border-white/10 rounded-2xl p-7">

            <h3 className="text-xl font-semibold flex items-center gap-3 mb-7">

              <BookOpen className="text-blue-400" />

              Planned Research Methodology

            </h3>

            <div className="space-y-4">

              {research.methodology.map((method) => (

                <div
                  key={method}
                  className="flex items-center gap-3 text-slate-300"
                >

                  <CheckCircle
                    size={18}
                    className="text-blue-400 shrink-0"
                  />

                  {method}

                </div>

              ))}

            </div>

          </div>

          {/* Research Interests */}

          <div className="bg-slate-900 border border-white/10 rounded-2xl p-7">

            <h3 className="text-xl font-semibold flex items-center gap-3 mb-7">

              <Brain className="text-blue-400" />

              Research Interests

            </h3>

            <div className="flex flex-wrap gap-3">

              {research.interests.map((interest) => (

                <span
                  key={interest}
                  className="px-4 py-2 rounded-lg text-sm bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 transition-colors"
                >

                  {interest}

                </span>

              ))}

            </div>

          </div>

        </div>

        {/* Research Collaboration */}

        <div className="mt-12 bg-gradient-to-r from-blue-600/10 to-cyan-500/5 border border-blue-500/20 rounded-2xl p-7 md:p-9 flex flex-wrap items-center justify-between gap-6">

          <div>

            <h3 className="text-xl md:text-2xl font-bold">
              Interested in Research Collaboration?
            </h3>

            <p className="text-slate-400 mt-3 max-w-2xl">
              I am open to research internships, summer research
              positions, and collaborations in Human–AI Interaction,
              HCI, and Human-Centred Software Engineering.
            </p>

          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-medium transition-colors"
          >

            Get in Touch

            <ArrowRight size={18} />

          </a>

        </div>

      </div>

    </section>
  );
}

export default Research;