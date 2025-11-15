import React from 'react';
import HolographicCard from './ui/holographic-card';

interface AboutSectionProps {
  onViewCv: () => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onViewCv }) => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center px-4">
        <div className="md:col-span-2 flex justify-center">
           <HolographicCard className="w-80 h-auto md:w-full">
            <img 
              src="https://i.imgur.com/JDrmeW0.jpeg" 
              alt="Sugiarno Panggalo"
              className="rounded-lg w-full h-full object-cover"
            />
          </HolographicCard>
        </div>
        <div className="md:col-span-3 text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4 text-white">About Me</h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            As a Mathematics Education graduate from Universitas Pelita Harapan, I have a strong foundation in numerical data processing and analysis, which I use to create detailed and accurate reports. I am proficient with the Microsoft Office suite, Google Workspace, and AI Automation tools like N8N to streamline repetitive tasks.
          </p>
          <p className="text-gray-400 mb-8 leading-relaxed">
            My experience in student organizations has equipped me with skills in event planning, management, and documentation. I am also skilled in multimedia editing with tools such as Canva, Capcut, and DaVinci Resolve. I possess strong soft skills, including communication, teamwork, and a readiness to adapt to new technologies.
          </p>
          <button
            onClick={onViewCv}
            className="px-8 py-3 border border-cyan-500 text-cyan-500 font-semibold rounded-lg hover:bg-cyan-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105"
          >
            View My CV
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;