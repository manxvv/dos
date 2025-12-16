"use client"
import React from 'react';
import { Camera, Instagram, Mail, Phone } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const Footer = ({  currentPage, setCurrentPage }) => {
      const { darkMode, setDarkMode } = useTheme();

  const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <footer className={`border-t py-12 transition-colors ${
      darkMode ? 'bg-black border-white/10' : 'bg-gray-50 border-gray-200'
    }`}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-6 h-6 text-orange-500" />
              <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                doshombrestudio
              </span>
            </div>
            <p className={darkMode ? 'text-gray-400 text-sm' : 'text-gray-600 text-sm'}>
              Capturing life's precious moments with passion and creativity.
            </p>
          </div>
          
          <div>
            <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h4>
            <div className="space-y-2">
              {navigation.map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`block transition-colors text-sm ${
                    darkMode ? 'text-gray-400 hover:text-orange-500' : 'text-gray-600 hover:text-orange-500'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Connect
            </h4>
            <div className="flex gap-4">
              <a target='_blank' href="https://www.instagram.com/doshombrestudio" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-orange-500' : 'text-gray-600 hover:text-orange-500'
              }`}>
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-orange-500' : 'text-gray-600 hover:text-orange-500'
              }`}>
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-orange-500' : 'text-gray-600 hover:text-orange-500'
              }`}>
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className={`border-t pt-8 text-center text-sm ${
          darkMode ? 'border-white/10 text-gray-400' : 'border-gray-200 text-gray-600'
        }`}>
          © 2026 doshombrestudio. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;