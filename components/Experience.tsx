const experiences = [
  {
    role: "Full Stack Developer",
    company: "Tech Startup",
    period: "2024 - Present",
    description: "Spearheaded the development of a high-performance web dashboard. Implemented modern React patterns, optimized Node.js backends, and reduced load times by 40%.",
  },
  {
    role: "Frontend Engineer",
    company: "Digital Agency",
    period: "2022 - 2024",
    description: "Built award-winning web experiences and scrollytelling interfaces using Next.js, Framer Motion, and Tailwind CSS. Collaborated closely with design teams to bring concepts to life.",
  },
];

export function Experience() {
  return (
    <section className="relative z-20 bg-transparent py-24 px-8 md:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight text-neutral-900 dark:text-white">
          Experience
        </h2>
        <div className="space-y-12 border-l border-neutral-300 dark:border-white/10 pl-8 ml-4">
          {experiences.map((exp, index) => (
            <div key={index} className="relative">
              {/* Glowing dot on timeline */}
              <div className="absolute -left-[41px] top-2 w-4 h-4 rounded-full bg-neutral-900 dark:bg-white shadow-[0_0_15px_rgba(0,0,0,0.2)] dark:shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                <h3 className="text-2xl font-semibold text-neutral-900 dark:text-white">{exp.role}</h3>
                <span className="text-neutral-500 text-sm tracking-widest uppercase mt-2 md:mt-0">{exp.period}</span>
              </div>
              <h4 className="text-xl text-neutral-700 dark:text-gray-300 mb-4">{exp.company}</h4>
              <p className="text-neutral-600 dark:text-gray-400 font-light leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
