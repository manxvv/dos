"use client"
import React from 'react';
import { Camera } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const AboutPage = () => {
    const {darkMode} = useTheme()
  return (
    <div className={`min-h-screen pt-24 pb-16 transition-colors ${
      darkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className={`text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              About Us
            </h1>
            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              The story behind the lens
            </p>
          </div>

          <div className={`rounded-2xl p-8 md:p-12 border mb-12 ${
            darkMode 
              ? 'bg-gradient-to-br from-gray-900 to-black border-white/10' 
              : 'bg-gradient-to-br from-gray-50 to-white border-gray-200'
          }`}>
            <div className="flex items-center justify-center mb-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                <Camera className="w-16 h-16 text-white" />
              </div>
            </div>
            
            <h2 className={`text-3xl font-bold mb-6 text-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Welcome to Doshombre Studio
            </h2>
            
            <div className={`space-y-4 leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>
                Founded with a passion for capturing life's most precious moments, Doshombre Studio has been at the forefront of creative photography for over 15 years. Our name reflects our dual approach to photography—combining technical expertise with artistic vision.
              </p>
              <p>
                We believe that every photograph tells a story, and our mission is to help you tell yours in the most beautiful and authentic way possible. Whether it's the joy of a wedding day, the confidence in a professional portrait, or the energy of a corporate event, we're dedicated to preserving your memories with creativity and care.
              </p>
              <p>
                Our team of experienced photographers brings together diverse perspectives and specialties, ensuring that we can handle any project with professionalism and artistry. We use state-of-the-art equipment and stay current with the latest techniques while never losing sight of what matters most—the human connection and emotion in every frame.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Our Vision', desc: 'To be the most trusted name in photography, known for quality and creativity' },
              { title: 'Our Mission', desc: 'Creating timeless images that capture authentic moments and emotions' },
              { title: 'Our Values', desc: 'Integrity, creativity, and dedication to exceeding client expectations' }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`rounded-xl p-6 border transition-colors ${
                  darkMode 
                    ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;