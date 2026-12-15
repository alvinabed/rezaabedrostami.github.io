import {
  ArrowUp,
  Mail,
  Code,
  ExternalLink,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Personal Information */}

          <div>

            <a
              href="#home"
              className="text-3xl font-bold tracking-wider"
            >

              REZA<span className="text-blue-500">.</span>

            </a>

            <p className="text-slate-300 font-medium mt-5">
              Mohammadreza Abedrostami
            </p>

            <p className="text-slate-400 text-sm leading-relaxed mt-3">
              Software Engineering · UI/UX Design ·
              Human–AI Interaction Research
            </p>

            <p className="text-slate-500 text-sm mt-4">
              LUT University, Finland
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-3">

              {quickLinks.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-blue-400 text-sm transition-colors"
                >

                  {link.name}

                </a>

              ))}

            </div>

          </div>

          {/* Social Links */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Connect With Me
            </h3>

            <div className="space-y-4">

              <a
                href="https://github.com/alvinabed"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors"
              >

                <Code size={18} />

                GitHub

                <ExternalLink size={13} />

              </a>

              <a
                href="https://linkedin.com/in/mohammadreza-abedrostami-7ba619168"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors"
              >

                LinkedIn

                <ExternalLink size={13} />

              </a>

              <a
                href="mailto:abedrostami.m@gmail.com"
                className="flex items-center gap-3 text-slate-400 hover:text-blue-400 text-sm transition-colors"
              >

                <Mail size={18} />

                Email Me

              </a>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-slate-500 text-sm text-center">
            © {currentYear} Mohammadreza Abedrostami.
            All rights reserved.
          </p>

          <p className="text-slate-500 text-sm">

            Built with{" "}

            <span className="text-blue-400">React</span>

            {" "}and{" "}

            <span className="text-blue-400">Tailwind CSS</span>

          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-blue-400 hover:border-blue-500 transition-colors"
          >

            <ArrowUp size={21} />

          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;