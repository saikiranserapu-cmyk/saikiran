import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const projects = [
  {
    title: "Career AI Analyzer",
    description: "An intelligent platform that analyzes resumes and GitHub/LinkedIn profiles to assess job readiness and provide personalized upskilling roadmaps.",
    image: "/career-ai.png",
    link: "#",
  },
];

export function Projects() {
  return (
    <section className="relative z-20 min-h-screen bg-transparent py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight text-neutral-900 dark:text-white">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              className={cn(
                "group relative block overflow-hidden rounded-3xl",
                "bg-black/5 border border-black/10 dark:bg-white/5 dark:border-white/10 backdrop-blur-xl",
                "p-10 transition-all duration-700 ease-out hover:-translate-y-2",
                "hover:bg-black/10 hover:border-neutral-300 hover:shadow-[0_0_50px_rgba(0,0,0,0.05)] dark:hover:bg-white/10 dark:hover:border-white/20 dark:hover:shadow-[0_0_50px_rgba(255,255,255,0.08)]"
              )}
            >
              {/* Subtle hover gradient glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-black/10 dark:from-white/10 to-transparent pointer-events-none" />
              
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-50 transition-opacity duration-700 mix-blend-overlay"
                />
              )}

              <div className="relative z-10 flex flex-col h-full justify-between min-h-[250px] md:min-h-[350px]">
                <h3 className="text-3xl font-semibold tracking-tight mb-4 text-neutral-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-neutral-600 dark:text-gray-400 text-lg font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-12 flex items-center text-sm font-medium text-neutral-500 dark:text-white/60 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors duration-300">
                  <span className="tracking-widem uppercase text-xs">Explore Project</span>
                  <svg
                    className="ml-3 w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300 ease-out"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
