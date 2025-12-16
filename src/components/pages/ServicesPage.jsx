"use client"
import React from 'react';
import { Camera, Award, Users, Heart, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const ServicesPage = ({ setCurrentPage }) => {
      const { darkMode, setDarkMode } = useTheme();

  const services = [
    { 
      title: 'Wedding Photography', 
      description: 'Capture every precious moment of your special day with our expert wedding photography services.',
      icon: Heart,
      price: 'From $2,500'
    },
    { 
      title: 'Portrait Sessions', 
      description: 'Professional portrait photography that captures your personality and tells your story.',
      icon: Camera,
      price: 'From $350'
    },
    { 
      title: 'Event Coverage', 
      description: 'Complete coverage of corporate events, parties, and special occasions.',
      icon: Users,
      price: 'From $800'
    },
    { 
      title: 'Commercial Work', 
      description: 'High-quality commercial photography for brands, products, and marketing campaigns.',
      icon: Award,
      price: 'Custom Quote'
    }
  ];

  return (
    <div className={`min-h-screen pt-24 pb-16 transition-colors ${
      darkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className={`text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our Services
          </h1>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Professional photography for every occasion
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div 
                key={idx}
                className={`rounded-2xl p-8 border transition-all group ${
                  darkMode 
                    ? 'bg-gradient-to-br from-gray-900 to-black border-white/10 hover:border-orange-500/50' 
                    : 'bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-orange-500/50'
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {service.title}
                </h3>
                <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-orange-500 font-semibold">{service.price}</span>
                  <button 
                    onClick={() => setCurrentPage('contact')}
                    className={`transition-colors flex items-center gap-2 ${
                      darkMode ? 'text-white hover:text-orange-500' : 'text-gray-900 hover:text-orange-500'
                    }`}
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;