import React, { useRef, MouseEvent } from 'react';
import { cn } from '../../lib/utils';

// Fix: Refactored component to use React.FC to correctly type it as a functional component,
// which allows standard React props like `key` and implicitly includes `children`.
interface HolographicCardProps {
  className?: string;
}

const HolographicCard: React.FC<HolographicCardProps> = ({ children, className }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        // Shadow moves opposite to the mouse from center
        const shadowX = (x - centerX) / 10; 
        const shadowY = (y - centerY) / 10;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
        card.style.setProperty('--bg-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--bg-y', `${(y / rect.height) * 100}%`);
        card.style.setProperty('--shadow-x', `${shadowX}px`);
        card.style.setProperty('--shadow-y', `${shadowY}px`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        // Reset properties to center
        card.style.setProperty('--x', `${card.offsetWidth / 2}px`);
        card.style.setProperty('--y', `${card.offsetHeight / 2}px`);
        card.style.setProperty('--bg-x', '50%');
        card.style.setProperty('--bg-y', '50%');
        card.style.setProperty('--shadow-x', `0px`);
        card.style.setProperty('--shadow-y', `0px`);
    };

    return (
        <div 
            className={cn("holographic-card", className)}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
            <div className="holo-glow"></div>
        </div>
    );
};

export default HolographicCard;