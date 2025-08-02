'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';
import Lenis from '@studio-freight/lenis';

// 1. Define your projects data here (or import from data.ts)
const projects = [
  {
    name: 'Merch Store',
    src: '/he.jpg',
    url: 'https://ecom-1-ks7w.onrender.com/',
  },
  {
    name: 'Authee',
    src: '/b.png',
    url: 'https://auth-simplified.onrender.com/',
  },
  {
    name: 'bougainvillea',
    src: '/c.png',
    url: 'https://merry-dusk-70a15d.netlify.app/',
  },
];

export default function Description(): JSX.Element {
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'end start'],
  });

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy?.();
  }, []);

  return (
    <main className="overflow-hidden">
      <div className="h-[10vh]" />
      <div ref={container}>
        {/* Exactly 3 slides: */}
        {projects.map((project, i) => (
          <Slide
            key={project.name}
            name={project.name}
            src={project.src}
            url={project.url}
            direction={i % 2 === 0 ? 'left' : 'right'}
            left={i === 0 ? '-40%' : i === 1 ? '-25%' : '-75%'}
            progress={scrollYProgress}
          />
        ))}
      </div>
      <div className="h-[10vh]" />
    </main>
  );
}

interface SlideProps {
  name: string;
  src: string;
  url: string;
  direction: 'left' | 'right';
  left: string;
  progress: MotionValue<number>;
}

const Slide: React.FC<SlideProps> = ({
  name,
  src,
  url,
  direction,
  left,
  progress,
}) => {
  const directionFactor = direction === 'left' ? -1 : 1;
  const translateX = useTransform(
    progress,
    [0, 1],
    [150 * directionFactor, -150 * directionFactor]
  );

  return (
    <motion.div
      onClick={() => window.open(url, '_blank')}
      style={{ x: translateX, left, cursor: 'pointer' }}
      className="relative flex whitespace-nowrap"
    >
      <Phrase name={name} src={src} />
      <Phrase name={name} src={src} />
      <Phrase name={name} src={src} />
    </motion.div>
  );
};

interface PhraseProps {
  name: string;
  src: string;
}

const Phrase: React.FC<PhraseProps> = ({ name, src }) => {
  return (
    <div className="px-5 flex gap-5 items-center">
      {/* Show project name instead of placeholder */}
      <p className="text-[7.5vw] font-bold">{name}</p>
      <span className="relative h-[7.5vw] aspect-[4/2] rounded-full overflow-hidden">
        <img src={src} alt={name} className="w-full h-full object-cover" />
      </span>
    </div>
  );
};
