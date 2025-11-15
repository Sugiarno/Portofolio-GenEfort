import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Experience } from '../types';

const ExperienceCard: React.FC<{ item: Experience }> = ({ item }) => (
  <div className="h-[30rem] flex flex-col justify-center p-8">
    <p className="text-4xl md:text-6xl font-bold text-gray-500 mb-6">{item.year}</p>
    <div className="text-gray-300">
      <h4 className="font-bold text-xl md:text-2xl text-cyan-400 mb-2">{item.title}</h4>
      <p className="text-lg font-semibold text-white mb-1">{item.company}</p>
      <p className="text-sm text-gray-400 mb-4">{item.period}</p>
      <ul className="list-disc pl-5 text-base space-y-2">
        {item.description.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </div>
  </div>
);

export const ScrollingExperience: React.FC<{ data: Experience[] }> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const cardHeight = 30; // height of one card in rem
  const totalContentHeight = data.length * cardHeight;
  const translateY = useTransform(scrollYProgress, [0, 1], [0, `-${totalContentHeight - cardHeight}rem`]);
  const scrollableHeight = data.length * 100; // 100vh per item

  return (
    <div ref={containerRef} className="relative" style={{ height: `${scrollableHeight}vh` }}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="relative h-[30rem] w-full max-w-4xl">
          {/* Gradient Mask */}
          <div className="absolute inset-0 w-full h-full [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
          
          <motion.div
            style={{ translateY }}
            className="absolute top-0 left-0 w-full"
          >
            {data.map((item, index) => (
              <ExperienceCard key={index} item={item} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
