import React from 'react';
import { GooeyText } from './GooeyText';
import HolographicCard from './ui/holographic-card';

const Hero: React.FC = () => {
  const skills = ['EduTech', 'Data entry', 'AI Automation', 'AI Chatbot', 'WebEdu (Materials & Games)'];

  return (
    <section className="min-h-screen flex items-center justify-center text-center -mt-20">
      <div className="max-w-7xl w-full px-4 flex flex-col items-center">
        <GooeyText
          texts={[
            "Building Web Solutions",
            "Automating with AI",
            "Creative Media",
          ]}
          morphTime={2}
          cooldownTime={1.5}
          className="mb-8 h-40"
          textClassName="text-5xl md:text-7xl font-extrabold text-cyan-400 tracking-tight whitespace-nowrap"
        />
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Hi, I'm Sugiarno Panggalo. A Mathematics Education graduate passionate about leveraging data, automation, and creative media to build effective digital solutions, especially in the education field.
        </p>
        <div className="mt-12 flex flex-wrap justify-center items-center gap-4 text-sm font-medium">
          {skills.map(skill => (
            <HolographicCard key={skill} className="px-5 py-2.5 rounded-full cursor-pointer">
              <span className="text-cyan-400 font-semibold">{skill}</span>
            </HolographicCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;