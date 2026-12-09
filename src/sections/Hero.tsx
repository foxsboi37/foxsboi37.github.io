
import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Software Developer • Full-Stack Builder
          </div>

          <p className="mb-4 text-lg font-medium tracking-wide text-gray-400">
            HELLO, WORLD. I'M
          </p>

          <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            James
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Houston.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-gray-300 sm:text-2xl">
            Full-Stack Development & Enterprise Technology
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            I'm a software developer with full-stack web and mobile
            development training and professional experience supporting
            Oracle Fusion Cloud ERP. I enjoy building practical applications,
            exploring new technologies, and creating software that solves
            real-world problems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-1 hover:shadow-violet-500/40"
            >
              Explore Projects
              <ArrowUpRight size={19} />
            </a>

            <a
              href="https://foxsboi37.github.io/james-houston-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/5 px-7 py-4 font-semibold text-cyan-300 transition hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              <Code2 size={19} />
              My Portfolio
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/foxsboi37"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold text-gray-200 transition hover:border-violet-500/50 hover:bg-white/10"
            >
              GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-gray-500">
            <ArrowDown size={17} className="animate-bounce text-violet-400" />
            Scroll to explore
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 opacity-70 blur-xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d20] shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Terminal size={14} />
                developer-terminal
              </div>
            </div>

            <div className="space-y-5 p-7 font-mono text-sm sm:p-9">
              <p className="text-gray-500">
                // Welcome to my development workspace
              </p>

              <p>
                <span className="text-violet-400">const</span>{" "}
                <span className="text-cyan-300">developer</span>{" "}
                <span className="text-white">= {"{"}</span>
              </p>

              <div className="space-y-3 pl-6">
                <p>
                  <span className="text-gray-400">name:</span>{" "}
                  <span className="text-green-300">"James Houston"</span>,
                </p>

                <p>
                  <span className="text-gray-400">background:</span>{" "}
                  <span className="text-green-300">"Oracle ERP"</span>,
                </p>

                <p>
                  <span className="text-gray-400">development:</span>{" "}
                  <span className="text-green-300">"Full Stack"</span>,
                </p>

                <p>
                  <span className="text-gray-400">technologies:</span> [
                </p>

                <div className="space-y-2 pl-6 text-cyan-300">
                  <p>"React",</p>
                  <p>"TypeScript",</p>
                  <p>"JavaScript",</p>
                  <p>"MongoDB",</p>
                  <p>"SQL",</p>
                  <p>"Oracle Fusion Cloud"</p>
                </div>

                <p><span className="text-white">],</span></p>

                <p>
                  <span className="text-gray-400">mindset:</span>{" "}
                  <span className="text-green-300">"Build. Learn. Improve."</span>
                </p>
              </div>

              <p className="text-white">{"};"}</p>

              <div className="flex items-center gap-2 pt-3 text-green-400">
                <span>➜</span>
                <span>Building something great...</span>
                <span className="animate-pulse">_</span>
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/[0.02] px-7 py-4 text-xs text-gray-500">
              <span className="text-violet-400">●</span> System online
              <span className="float-right">FOXDEV v1.0</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
