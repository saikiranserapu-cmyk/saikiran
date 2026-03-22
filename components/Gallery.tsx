import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const images = [
  {
    src: "/hackathon-1.jpg",
    alt: "Hackathon Group Photo 1",
  },
  {
    src: "/hackathon-2.jpg",
    alt: "Hackathon Stage Photo 2",
  },
];

export function Gallery() {
  return (
    <section className="relative z-20 bg-transparent py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-neutral-900 dark:text-white">
          Hackathon Moments
        </h2>
        <p className="text-xl text-neutral-600 dark:text-gray-400 font-light max-w-2xl mb-16">
          Memories captured during Hackforge, celebrating teamwork, innovation, and coding!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {images.map((img, index) => (
            <div
              key={index}
              className={cn(
                "group relative block overflow-hidden rounded-3xl",
                "bg-black/5 border border-neutral-300 dark:bg-white/5 dark:border-white/10 backdrop-blur-xl p-2",
                "transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]"
              )}
            >
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
