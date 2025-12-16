"use client"
import React from 'react';
import { Camera } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const PortfolioPage = () => {
      const { darkMode, setDarkMode } = useTheme();

  return (
    <div className={`min-h-screen pt-24 pb-16 transition-colors ${
      darkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className={`text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our Portfolio
          </h1>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            A collection of our finest work
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div 
              key={idx}
              className={`group relative aspect-square rounded-lg overflow-hidden cursor-pointer ${
                darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-100 to-gray-200'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-purple-500/20 group-hover:opacity-0 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera className={`w-16 h-16 group-hover:scale-125 transition-transform ${
                  darkMode ? 'text-white/30' : 'text-gray-400'
                }`} />
              </div>
              <div className={`absolute inset-0 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 ${
                darkMode ? 'bg-black/70' : 'bg-white/90'
              }`}>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  View Project
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;