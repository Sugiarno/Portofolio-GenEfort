import React from 'react';
import { Timeline } from './ui/timeline';
import { Experience } from '../types';

const experienceData: Experience[] = [
  {
    year: "2024",
    title: "Teacher of Mathematics, Physical Education, and Elective Computer & Design",
    company: "SLH Biak",
    period: "Jul 2024 - Present",
    description: ["Creating interactive and innovative teaching materials to assist other teachers and students."],
  },
  {
    year: "2023",
    title: "Coordinator of Design, Documentation, and Multimedia Division",
    company: "Advanced Leadership Training 2023",
    period: "May 2023 - Jul 2023",
    description: [
      "Responsible for documenting organizational activities, including design, photos, videos, and reports.",
      "Managed and archived important multimedia files and organizational documents using Google Drive.",
    ],
  },
  {
    year: "2022",
    title: "Administrator of Mathematics Education Student Association",
    company: "Mathematics Education Student Association (Non-Academic Dept.)",
    period: "Jul 2022 - Jul 2023",
    description: [
      "Designed and organized various non-academic activities to support student development.",
      "Composed detailed and accurate activity proposals and accountability reports.",
      "Coordinated and led two major work programs, \"First Gathering\" and \"Sport Day,\" attracting up to 100 participants.",
    ],
  }
];

const ExperienceSection: React.FC = () => {
  const timelineData = experienceData.map(item => ({
    title: item.year,
    content: (
      <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg border border-gray-700 backdrop-blur-sm">
        <h4 className="font-bold text-xl text-cyan-400 mb-2">{item.title}</h4>
        <p className="text-lg font-semibold text-white mb-1">{item.company}</p>
        <p className="text-sm text-gray-400 mb-4">{item.period}</p>
        <ul className="list-disc pl-5 text-gray-300 space-y-2">
          {item.description.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <section id="experience" className="pb-20">
      <Timeline 
        data={timelineData}
        title="Work Experience"
        description="This is a timeline of my professional experience, showcasing my journey and key responsibilities."
      />
    </section>
  );
};

export default ExperienceSection;