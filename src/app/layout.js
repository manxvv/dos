import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/context/ThemeContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Doshombre Studio - Professional Photography',
  description: 'Capturing timeless moments with professional photography services',
  icons: {
    icon: '/logo.jpg',
  },
};




export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
          <ThemeProvider>
        <Header />
        <main className="pt-6">
          {children}
        </main>
        <Footer />
          </ThemeProvider>
      </body>
    </html>
  );
}