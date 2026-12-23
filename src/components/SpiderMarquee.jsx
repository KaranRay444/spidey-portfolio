import React from 'react';
import { image1, image2 } from '../assets.js';

export const SpiderMarquee = () => {
  const words1 = ['DATA ANALYST','SQL & BIGQUERY','REST API DEVELOPMENT','BACKEND DEVELOPER','NODE.JS & EXPRESS','DATA VALIDATION'];

  const words2 = ['MONGODB','JAVASCRIPT','CLEAN DATA PIPELINES','GIT & GITHUB','DASHBOARDS','IMMEDIATE JOINER'];

  return (
    <div className="relative py-8 bg-[#F8F9FA] overflow-hidden select-none -my-4 z-20">
      {/* Top Banner Tilted Left */}
      <div className="relative -rotate-2 transform scale-105 bg-red-600 border-y-2 border-black shadow-lg py-2.5 overflow-hidden flex items-center">
        <div className="flex animate-marquee whitespace-nowrap gap-8 text-white font-syne font-black text-sm tracking-wider uppercase items-center">
          {[...words1, ...words1, ...words1].map((text, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-4">
                <img src={image2} alt="Spider Logo" className="w-6 h-6 object-contain inline-block drop-shadow" />
                <span>{text}</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bottom Banner Tilted Right */}
      <div className="relative rotate-2 -mt-4 transform scale-105 bg-black border-y-2 border-red-600 shadow-xl py-2.5 overflow-hidden flex items-center z-10">
        <div className="flex animate-marquee-reverse whitespace-nowrap gap-8 text-red-500 font-syne font-black text-sm tracking-wider uppercase items-center">
          {[...words2, ...words2, ...words2].map((text, i) => (
            <React.Fragment key={i}>
              <span className="flex items-center gap-4">
                <img src={image1} alt="Spider Web" className="w-5 h-5 object-contain inline-block invert opacity-80" />
                <span>{text}</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
