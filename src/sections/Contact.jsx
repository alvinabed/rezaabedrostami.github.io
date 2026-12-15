import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  Mail,
  MapPin,
  Send,
  Download,
  ExternalLink,
  Code,
  Briefcase,
} from "lucide-react";

const contactEmail = "abedrostami.m@gmail.com";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
    external: false,
  },
  {
    icon: Briefcase,
    title: "LinkedIn",
    value: "Connect with me",
    href: "https://linkedin.com/in/mohammadreza-abedrostami-7ba619168",
    external: true,
  },
  {
    icon: Code,
    title: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/alvinabed",
    external: true,
  },
];

function Contact() {
  const reduceMotion = useReducedMotion();
  const baseUrl = import.meta.env.BASE_URL;

  const [formData, setFormData] = useState(initialForm);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(formData.subject);

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      formData.message
    );

    window.location.href =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  const inputStyle =
    "w-full bg-slate-950/60 border border-white/10 " +
    "rounded-xl px-4 py-3 text-white placeholder:text-slate-500 " +
    "outline-none focus:border-blue-500 transition-colors";

  return (
    <section id="contact" className="py-28">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}

        <div className="text-center mb-16">

          <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
            Let's connect
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Get in <span className="text-blue-400">Touch</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-5" />

          <p className="text-slate-400 max-w-2xl mx-auto mt-5 leading-relaxed">
            Whether you have a job opportunity, a research
            collaboration, or an interesting project in mind,
            I would be happy to hear from you.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Information */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
          >

            <h3 className="text-2xl font-bold mb-4">
              Let's Work Together
            </h3>

            <p className="text-slate-400 leading-relaxed mb-8">
              I am currently looking for Summer 2027
              opportunities in software engineering,
              UI/UX design, artificial intelligence,
              IT, and academic research.
            </p>

            {/* Availability */}

            <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6 mb-8">

              <div className="flex items-center gap-3">

                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>

                <h4 className="text-green-400 font-semibold">
                  Open to Summer 2027 Opportunities
                </h4>

              </div>

              <div className="flex items-center gap-2 text-slate-400 text-sm mt-4">

                <MapPin size={17} />

                Based in Finland · Open to relocation within Finland

              </div>

            </div>

            {/* Contact Cards */}

            <div className="space-y-4">

              {contactLinks.map((item) => {

                const Icon = item.icon;

                return (

                  <a
                    key={item.title}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 bg-slate-900 border border-white/10 rounded-2xl p-5 hover:border-blue-500/50 transition-colors"
                  >

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">

                      <Icon size={24} />

                    </div>

                    <div className="flex-1 min-w-0">

                      <h4 className="font-semibold">
                        {item.title}
                      </h4>

                      <p className="text-slate-400 text-sm mt-1 break-words">
                        {item.value}
                      </p>

                    </div>

                    <ExternalLink
                      size={18}
                      className="text-slate-500 shrink-0"
                    />

                  </a>

                );

              })}

            </div>

            {/* Download CV */}

            <a
              href={`${baseUrl}CV.pdf`}
              download
              className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 rounded-xl px-6 py-3.5 font-medium mt-8 transition-colors"
            >

              <Download size={20} />

              Download My CV

            </a>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
            className="bg-slate-900 border border-white/10 rounded-3xl p-6 md:p-9"
          >

            <h3 className="text-2xl font-bold mb-3">
              Send Me a Message
            </h3>

            <p className="text-slate-400 text-sm mb-8">
              Have something in mind? Feel free to contact me.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Name */}

              <div>

                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className={inputStyle}
                />

              </div>

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  required
                  className={inputStyle}
                />

              </div>

              {/* Subject */}

              <div>

                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity, research collaboration..."
                  required
                  className={inputStyle}
                />

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className={`${inputStyle} resize-y`}
                />

              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 rounded-xl px-6 py-4 font-medium transition-colors cursor-pointer"
              >

                <Send size={20} />

                Send via Email

              </button>

              <p className="text-xs text-slate-500 text-center">
                This form opens your default email application.
              </p>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Contact;