import React from 'react';
import { PortfolioItem, PortfolioLink } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';
import { VideoIcon } from './icons/VideoIcon';
import { CodeIcon } from './icons/CodeIcon';
import { GalleryIcon } from './icons/GalleryIcon';
import { ExpandableGallery } from './ui/gallery-animation';

interface PortfolioCardProps {
  item: PortfolioItem;
  openModal: (content: React.ReactNode) => void;
  addToast: (message: string) => void;
}


const WebsiteLinksViewer: React.FC<{ title: string; links: PortfolioLink[], addToast: (message: string) => void; }> = ({ title, links, addToast }) => {
  const [activeGrade, setActiveGrade] = React.useState<PortfolioLink | null>(null);

  if (activeGrade && activeGrade.subLinks) {
    return (
      <div className="bg-gray-800 rounded-lg shadow-2xl p-8 max-w-md w-full text-left">
        <div className="flex items-center mb-6">
          <button
            onClick={() => setActiveGrade(null)}
            className="text-cyan-400 hover:text-cyan-300 transition-colors mr-4"
            aria-label="Go back to grades"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h3 className="text-xl font-bold text-white">{activeGrade.label} Resources</h3>
        </div>
        <div className="flex flex-col space-y-3">
          {activeGrade.subLinks.map(subLink => (
            <a
              key={subLink.label}
              href={subLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-left px-4 py-3 border border-gray-700 bg-gray-900/50 text-gray-300 font-semibold rounded-lg transition-all duration-300 hover:bg-gray-700 hover:border-cyan-500 hover:text-white"
            >
              {subLink.label}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow-2xl p-8 max-w-xl w-full text-center">
      <h3 className="text-xl font-bold text-white mb-6">{title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {links.map(link => (
          <button
            key={link.label}
            onClick={() => {
              if (link.notification) {
                addToast(link.notification);
              } else if (link.subLinks) {
                setActiveGrade(link);
              } else if (!link.disabled) {
                window.open(link.url, '_blank', 'noopener,noreferrer');
              }
            }}
            disabled={link.disabled}
            className={`px-4 py-2 border font-semibold rounded-lg transition-all duration-300 ${
              link.disabled
                ? 'border-gray-600 text-gray-500 opacity-50 cursor-not-allowed'
                : 'border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transform hover:scale-105'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </div>
  );
};


const PortfolioCard: React.FC<PortfolioCardProps> = ({ item, openModal, addToast }) => {
  const { type, title, thumbnailUrl, contentUrl } = item;

  const handleCardClick = () => {
    if (type === 'photo') {
      openModal(
        <div className="bg-gray-800 rounded-lg shadow-2xl p-2">
          <img src={contentUrl as string} alt={title} className="max-w-full max-h-[80vh] rounded-lg" />
        </div>
      );
    } else if (type === 'video') {
      openModal(
        <div className="bg-gray-800 rounded-lg shadow-2xl w-[80vw] max-w-4xl overflow-hidden">
          <div className="aspect-w-16 aspect-h-9 w-full">
            <iframe 
              src={contentUrl as string} 
              title={title}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      );
    } else if (type === 'gallery') {
      openModal(
        <div className="bg-gray-800 rounded-lg shadow-2xl p-4 flex flex-col gap-4 w-[90vw] max-w-7xl h-auto max-h-[90vh]">
          <div className="flex-grow h-[60vh] md:h-auto md:flex-1 min-h-0">
            <ExpandableGallery images={contentUrl as string[]} className="h-full w-full" />
          </div>
          {item.description && (
            <div className="flex-shrink-0 border-t border-gray-700 pt-4 mt-4 overflow-y-auto">
               <div className="text-left p-2">
                {item.description}
               </div>
            </div>
          )}
        </div>
      );
    } else if (type === 'website-links') {
      openModal(<WebsiteLinksViewer title={title} links={contentUrl as PortfolioLink[]} addToast={addToast} />);
    } else { // 'website'
      window.open(contentUrl as string, '_blank', 'noopener,noreferrer');
    }
  };

  const Icon = type === 'photo' ? PhotoIcon : type === 'video' ? VideoIcon : type === 'gallery' ? GalleryIcon : CodeIcon;
  const ctaText = type === 'website' ? 'Visit Site' : type === 'gallery' ? 'View Gallery' : type === 'website-links' ? 'View Options' : 'View';

  return (
    <div 
      className="group bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-cyan-500/20 hover:scale-105 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative">
        <img src={thumbnailUrl} alt={title} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-opacity duration-300 flex items-center justify-center">
           <span className="text-white font-bold text-lg px-4 py-2 border-2 border-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">{ctaText}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <div className="p-2 bg-gray-700 rounded-full">
            <Icon className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;