import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative bg-stone-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-60"
          src="https://picsum.photos/1920/1080?grayscale&blur=2"
          alt="Vineyard landscape"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl serif">
          Drink better wine, <br className="hidden sm:block" /> wherever you are.
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl text-stone-300">
          Curated guides for the modern wine traveler. Discover hidden cellars, 
          biodynamic pioneers, and the best places to eat in wine country.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <button
            onClick={onCtaClick}
            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-stone-900 bg-white hover:bg-stone-100 md:py-4 md:text-lg md:px-10 transition-all shadow-lg hover:shadow-xl"
          >
            Ask the Concierge
          </button>
        </div>
      </div>
    </div>
  );
};