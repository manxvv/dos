"use client"
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Image from 'next/image';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, setDarkMode } = useTheme();
  const pathname = usePathname();

  const navigation = [
    { id: '/', label: 'Home' },
    { id: '/portfolio', label: 'Portfolio' },
    { id: '/about', label: 'About' },
    { id: '/services', label: 'Services' },
    { id: '/contact', label: 'Contact' }
  ];

  return (
    <header className={`fixed w-full top-0 z-50 border-b transition-colors ${
      darkMode 
        ? 'bg-black/80 backdrop-blur-md border-white/10' 
        : 'bg-white/80 backdrop-blur-md border-gray-200'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
         <Link href="/" className="flex items-center gap-2">
  <Image 
    src={!darkMode ? "/logo.jpg" : "/logo-light.jpeg"}
    alt="Logo"
    width={60}
    height={60}
    className="w-8 h-8 object-contain rounded-full"
    priority
  />

</Link>

          
          <div className="hidden md:flex items-center gap-8">
            {navigation.map(item => (
              <Link
                key={item.id}
                href={item.id}
                className={`text-sm font-medium transition-colors ${
                  pathname === item.id 
                    ? 'text-orange-500' 
                    : darkMode 
                      ? 'text-white hover:text-orange-400' 
                      : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-colors ${
                darkMode 
                  ? 'bg-white/10 hover:bg-white/20 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          <button 
            className={darkMode ? 'md:hidden text-white' : 'md:hidden text-gray-900'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-4 pb-4">
            {navigation.map(item => (
              <Link
                key={item.id}
                href={item.id}
                onClick={() => setMenuOpen(false)}
                className={`block py-2 text-sm font-medium transition-colors ${
                  pathname === item.id 
                    ? 'text-orange-500' 
                    : darkMode 
                      ? 'text-white hover:text-orange-400' 
                      : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-full text-left py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
                darkMode ? 'text-white hover:text-orange-400' : 'text-gray-700 hover:text-orange-500'
              }`}
            >
              {darkMode ? <><Sun className="w-4 h-4" /> Light Mode</> : <><Moon className="w-4 h-4" /> Dark Mode</>}
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;