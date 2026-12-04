
import {
  Code2,
  Database,
  Globe,
  Layers,
  Terminal,
  Cpu,
  GraduationCap,
  Rocket,
} from "lucide-react";

const About = () => {
  const technologies = [
    { name: "JavaScript", icon: Code2 },
    { name: "TypeScript", icon: Code2 },
    { name: "React", icon: Layers },
    { name: "HTML & CSS", icon: Globe },
    { name: "Tailwind CSS", icon: Layers },
    { name: "SQL & Databases", icon: Database },
    { name: "REST APIs", icon: Terminal },
    { name: "Oracle Fusion Cloud ERP", icon: Cpu },
  ];

  return (
    <section id="about" className="relative overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <GraduationCap size={16} />
            ABOUT ME
          </div>

          <h2 className="text-4xl font-black text-white sm:text-5xl">
            Behind the{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Code
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">
              Creating, Learning, and Building
            </h3>

            <p className="leading-8 text-gray-400">
              I'm James Houston, an aspiring software developer
              passionate about building useful applications and
              solving real-world problems through technology.
            </p>

            <p className="leading-8 text-gray-400">
              My development background includes full-stack web
              and mobile development training, along with experience
              supporting Oracle Fusion Cloud ERP solutions.
            </p>

            <p className="leading-8 text-gray-400">
              I enjoy exploring new technologies, working with APIs,
              developing modern interfaces, and continuously
              improving my programming skills through hands-on
              projects.
            </p>

            <div className="grid gap-4 pt-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <Rocket className="mb-3 text-violet-400" size={25} />
                <h4 className="font-bold text-white">
                  Always Building
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Turning ideas into working applications.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <GraduationCap className="mb-3 text-cyan-400" size={25} />
                <h4 className="font-bold text-white">
                  Always Learning
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Expanding my knowledge through development.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-7 text-2xl font-bold text-white">
              Technologies & Tools
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {technologies.map((technology) => {
                const Icon = technology.icon;

                return (
                  <div
                    key={technology.name}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-[#0c0d20]/80 p-4 transition hover:-translate-y-1 hover:border-violet-500/40 hover:bg-violet-500/5"
                  >
                    <Icon
                      size={21}
                      className="shrink-0 text-violet-400 transition group-hover:text-cyan-400"
                    />

                    <span className="text-sm font-medium text-gray-300">
                      {technology.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
