import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const skills = [
  "TypeScript", "React", "Next.js", "Node.js", "Express", 
  "MongoDB", "Tailwind CSS", "Framer Motion", "Python", "Git"
];

export function Skills() {
  return (
    <section className="relative z-20 bg-transparent py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight text-neutral-900 dark:text-white">
          My Skills
        </h2>
        <div className="flex flex-wrap gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={cn(
                "px-6 py-3 rounded-full text-lg font-medium text-neutral-800 dark:text-white",
                "bg-black/5 border border-black/10 dark:bg-white/5 dark:border-white/10 backdrop-blur-md",
                "transition-all duration-300 hover:bg-black/10 dark:hover:bg-white/10 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              )}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
