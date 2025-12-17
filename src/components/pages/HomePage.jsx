"use client"
import React from 'react';
import { Camera, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { MacbookScrollDemo } from '@/context/MacbookScrollDemo';

const HomePage = ({ setCurrentPage }) => {
      const { darkMode, setDarkMode } = useTheme();

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Done' },
    { number: '15+', label: 'Years Experience' },
    { number: '50+', label: 'Awards Won' }
  ];

  const portfolioCategories = [
    { name: 'Weddings', images: 12, color: 'from-rose-500 to-pink-500' },
    { name: 'Portraits', images: 18, color: 'from-purple-500 to-indigo-500' },
    { name: 'Events', images: 15, color: 'from-blue-500 to-cyan-500' },
    { name: 'Commercial', images: 10, color: 'from-amber-500 to-orange-500' }
  ];

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'bg-black' : 'bg-white'}`}>
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className={`absolute inset-0 ${
          darkMode 
            ? 'bg-gradient-to-br from-orange-600/20 via-black to-purple-600/20' 
            : 'bg-gradient-to-br from-orange-200/40 via-white to-purple-200/40'
        }`} />
        <div className={`absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCA0LjVjLS44MjggMC0xLjUuNjcyLTEuNSAxLjVzLjY3MiAxLjUgMS41IDEuNSAxLjUtLjY3MiAxLjUtMS41LS42NzItMS41LTEuNS0xLjV6IiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iLjUiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] ${
          darkMode ? 'opacity-30' : 'opacity-20'
        }`} />
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className={`text-6xl md:text-8xl font-bold mb-6 tracking-tight ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Capturing
            <span className="block bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Timeless Moments
            </span>
          </h1>
          <p className={`text-xl md:text-2xl mb-8 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Professional photography that tells your unique story
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('portfolio')}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-orange-500/50 transition-all flex items-center justify-center gap-2"
            >
              View Portfolio <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`px-8 py-4 font-semibold rounded-full border transition-all ${
                darkMode 
                  ? 'bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20' 
                  : 'bg-gray-900/10 text-gray-900 border-gray-300 hover:bg-gray-900/20'
              }`}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
      <MacbookScrollDemo/>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {stat.number}
              </div>
              <div className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Featured Work
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore our diverse portfolio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {portfolioCategories.map((category, idx) => (
            <div 
              key={idx}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setCurrentPage('portfolio')}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                <h3 className="text-3xl font-bold mb-2 group-hover:scale-110 transition-transform">{category.name}</h3>
                <p className="text-white/80">{category.images} Projects</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;