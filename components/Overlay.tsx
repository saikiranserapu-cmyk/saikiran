"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function Overlay() {
  const { scrollYProgress } = useScroll();

  // Opacity transforms
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);

  // Parallax y transforms (moves opposite to scroll or slightly faster)
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.45], [100, -100]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.75], [100, -100]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Section 1: Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 sm:p-8"
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
          saikiran
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide drop-shadow-md">
          Full Stack Developer.
        </p>
      </motion.div>

      {/* Section 2: Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center text-left p-6 sm:p-8 md:p-24"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight max-w-2xl text-white drop-shadow-md">
          I build digital experiences.
        </h2>
      </motion.div>

      {/* Section 3: Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right p-6 sm:p-8 md:p-24"
      >
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight max-w-2xl text-white drop-shadow-md">
          Bridging design and engineering.
        </h2>
      </motion.div>
    </div>
  );
}
