import React from 'react';
import { PortfolioItem } from '../types';
import PortfolioCard from './PortfolioCard';

interface PortfolioSectionProps {
  portfolioItems: PortfolioItem[];
  openModal: (content: React.ReactNode) => void;
  addToast: (message: string) => void;
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ portfolioItems, openModal, addToast }) => {
  return (
    <section id="portfolio" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">My Portfolio</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioItems.map(item => (
          <PortfolioCard key={item.id} item={item} openModal={openModal} addToast={addToast} />
        ))}
      </div>
    </section>
  );
};

export default PortfolioSection;