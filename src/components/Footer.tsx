
import {
  ArrowUp,
  Code2,
  Mail,
  Github,
  Phone,
  ExternalLink,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080918] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">

          {/* Branding */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500">
                <Code2 size={22} className="text-white" />
              </div>

              <div>
                <span className="block text-lg font-bold text-white">
                  FOX<span className="text-violet-400">DEV</span>
                </span>
                <span className="text-[10px] tracking-[0.25em] text-gray-500">
                  PROJECT HUB
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-500">
              Exploring technology, building applications,
              and turning ideas into digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {[
                { name: "Home", href: "#home" },
                { name: "Projects", href: "#projects" },
                { name: "About", href: "#about" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-gray-500 transition hover:text-violet-400"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-5 font-bold text-white">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="https://github.com/foxsboi37"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-violet-400"
              >
                <Github size={19} />
                GitHub Profile
                <ExternalLink size={13} />
              </a>

              <a
                href="https://foxsboi37.github.io/james-houston-portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-violet-400"
              >
                <Code2 size={19} />
                Developer Portfolio
                <ExternalLink size={13} />
              </a>

              <a
                href="mailto:jimdelrio37@outlook.com"
                className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-violet-400"
              >
                <Mail size={19} />
                Email Me
              </a>

              <a
                href="tel:+12253641400"
                className="flex items-center gap-3 text-sm text-gray-500 transition hover:text-violet-400"
              >
                <Phone size={19} />
                (225) 364-1400
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-center text-xs text-gray-600">
            © {currentYear} James Houston. All rights reserved.
          </p>

          <p className="text-xs text-gray-600">
            Designed & Built with React, TypeScript & Tailwind CSS.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-violet-400 transition hover:border-violet-500/40 hover:bg-violet-500/10"
          >
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
