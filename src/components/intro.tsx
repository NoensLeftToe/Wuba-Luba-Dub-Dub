// components/Intro.tsx
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Intro() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0vh', '150vh']);

  return (
    <div ref={container} className="h-screen overflow-hidden relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/5.jpg"
          alt="Intro Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated Foreground Content */}
      <motion.div style={{ y }} className="relative h-full z-10">
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-6xl font-extrabold text-white drop-shadow-lg">
            Projects. (more on the way)
       </h1>

        </div>
      </motion.div>
    </div>
  );
}
