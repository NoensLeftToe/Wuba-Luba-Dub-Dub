import React, { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export default function Section(): JSX.Element {
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10vh', '10vh']);

  return (
    <div
      ref={container}
      className="relative flex items-center justify-center h-screen overflow-hidden"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      {/* Background Image with motion scroll effect */}
      <div className="fixed top-[-10vh] left-0 h-[120vh] w-full -z-10">
        <motion.div style={{ y }} className="relative w-full h-full">
          <img
            src="/so.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Overlay Message */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-lg">
          In Progress
        </h1>
        <p className="mt-4 text-2xl md:text-4xl text-white drop-shadow-md">
          Coming Soon
        </p>
      </div>
    </div>
  );
}
