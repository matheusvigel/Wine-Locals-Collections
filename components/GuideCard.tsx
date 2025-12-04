import React from 'react';
import { Guide } from '../types';

interface GuideCardProps {
  guide: Guide;
}

export const GuideCard: React.FC<GuideCardProps> = ({ guide }) => {
  return (
    <div className="group flex flex-col overflow-hidden cursor-pointer">
      <div className="relative flex-shrink-0 aspect-[4/3] overflow-hidden rounded-lg">
        <img
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={guide.imageUrl}
          alt={guide.title}
        />
        <div className="absolute top-4 left-4">
           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/90 text-stone-800 uppercase tracking-wide">
            {guide.location}
          </span>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-between pt-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-red-800 mb-1">
            {guide.tags.join(' • ')}
          </p>
          <h3 className="text-xl font-bold text-stone-900 serif group-hover:text-red-800 transition-colors">
            {guide.title}
          </h3>
          <p className="mt-2 text-base text-stone-500 line-clamp-2">
            {guide.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};