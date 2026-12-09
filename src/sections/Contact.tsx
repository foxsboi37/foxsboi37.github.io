
import {
  Mail,
  ArrowUpRight,
  MessageSquare,
  MapPin,
  Send,
  Phone,
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
            <MessageSquare size={16} />
            GET IN TOUCH
          </div>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Let's Connect
            <span className="text-violet-400">.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Interested in my work, have a project idea, or want
            to discuss an opportunity? I'd love to hear from you.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0c0d20]/80 p-8 shadow-2xl shadow-black/20 sm:p-12">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/20">
              <Send size={29} className="text-white" />
            </div>

            <h3 className="text-2xl font-bold text-white">
              Have something in mind?
            </h3>

            <p className="mt-3 text-sm text-gray-400">
              Let's start a conversation.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <a
              href="mailto:jimdelrio37@outlook.com"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-500/50 hover:bg-violet-500/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <Mail size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-gray-500">Email Me</p>
                <p className="mt-1 break-all text-sm font-semibold text-white">
                  jimdelrio37@outlook.com
                </p>
              </div>

              <ArrowUpRight size={19} className="shrink-0 text-gray-500 transition group-hover:text-violet-400" />
            </a>

            <a
              href="tel:+12253641400"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-green-500/50 hover:bg-green-500/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
                <Phone size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-gray-500">Call Me</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  (225) 364-1400
                </p>
              </div>

              <ArrowUpRight size={19} className="shrink-0 text-gray-500 transition group-hover:text-green-400" />
            </a>

            <a
              href="https://github.com/foxsboi37"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-500/50 hover:bg-cyan-500/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.63 10.63 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm text-gray-500">GitHub Profile</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  @foxsboi37
                </p>
              </div>

              <ArrowUpRight size={19} className="shrink-0 text-gray-500 transition group-hover:text-cyan-400" />
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <MapPin size={16} className="text-violet-400" />
            Bernice, Louisiana
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
