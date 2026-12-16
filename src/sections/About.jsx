import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  Palette,
  Brain,
} from "lucide-react";

const stats = [
  { value: "4.52/5", label: "Master's GPA" },
  { value: "84/120", label: "ECTS Completed" },
  { value: "2+", label: "Years of IT & UX Experience" },
  { value: "3 Months", label: "UX Design Internship" },
];

const expertise = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Developing reliable and user-friendly software solutions using modern technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Designing intuitive digital experiences through wireframing, prototyping, and user-centred design.",
  },
  {
    icon: Brain,
    title: "Human–AI Interaction",
    description:
      "Exploring adaptive interfaces, human–AI collaboration, and intelligent decision-support systems.",
  },
  {
    icon: GraduationCap,
    title: "Research & Teaching",
    description:
      "Conducting academic research and preparing to support students in learning UX design methodologies.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="py-28 bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-medium tracking-widest uppercase text-sm mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-blue-400">Me</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Personal Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-relaxed">
              Connecting Technology,
              <span className="text-blue-400">
                {" "}Design & Research
              </span>
            </h3>

            <div className="space-y-5 text-slate-400 leading-relaxed">

              <p>
                I am a Master's student in Software Engineering
                at LUT University in Finland, with a background
                in computer engineering, software development,
                UI/UX design, and IT infrastructure.
              </p>

              <p>
                During my internship at Twilight21, I worked on
                the TalkieTrail platform, designing user flows,
                wireframes, and interactive prototypes to create
                intuitive and accessible digital experiences.
              </p>

              <p>
                I am currently conducting my Master's thesis
                as part of the CATCH research project, focusing
                on human–AI collaboration and adaptive user
                interfaces for complex emergency response
                scenarios.
              </p>

              <p>
                I am also an incoming Teaching Assistant at LUT
                University for the User Experience and Intelligent
                Systems course.
              </p>

              <p>
                My goal is to develop intelligent, human-centred
                technology that solves real-world problems and
                improves people's lives.
              </p>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 mt-9">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-blue-500/50 transition-colors"
                >
                  <h4 className="text-2xl md:text-3xl font-bold text-blue-400">
                    {stat.value}
                  </h4>

                  <p className="text-slate-400 text-sm mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Expertise Cards */}
          <div className="tilt-grid grid sm:grid-cols-2 gap-5">

            {expertise.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="tilt-card group bg-slate-900 border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-colors duration-300"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-blue-500/10 text-blue-400 rounded-xl mb-5">
                    <Icon size={25} />
                  </div>

                  <h4 className="text-lg font-semibold mb-3">
                    {item.title}
                  </h4>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;