// Fix: Import React to resolve 'Cannot find namespace' error for React.ReactNode.
import React from 'react';

export type PortfolioItemType = 'photo' | 'video' | 'website' | 'gallery' | 'website-links';

export interface PortfolioLink {
  label: string;
  url: string;
  disabled?: boolean;
  subLinks?: { label: string; url: string; }[];
  notification?: string;
}

export interface PortfolioItem {
  id: number;
  type: PortfolioItemType;
  title: string;
  thumbnailUrl: string;
  contentUrl: string | string[] | PortfolioLink[];
  category: string;
  description?: React.ReactNode;
}

export interface Comment {
  id: number;
  author: string;
  text: string;
  isAI: boolean;
  isLoading?: boolean;
  timestamp: Date;
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  period: string;
  description: string[];
}