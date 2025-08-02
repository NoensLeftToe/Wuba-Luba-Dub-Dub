'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Intro from '@/components/intro';
import Description from '@/components/Description';
import Section from '@/components/Section';
export default function Projects(): JSX.Element {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <main>
       <Intro />
      
      <div className="h-screen">
        <Description />
      </div>

      <Section />
       
    </main>
  );
}
