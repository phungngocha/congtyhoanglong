import React from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { PageId, Language } from '../types';
import Logo from './Logo';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Header({ currentPage, setCurrentPage, language, setLanguage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home' as PageId, labelVi: 'TRANG CHỦ', labelEn: 'HOME' },
    { id: 'projects' as PageId, labelVi: 'KHÁM PHÁ DỰ ÁN', labelEn: 'PROJECTS' },
    { id: 'pricing' as PageId, labelVi: 'BẢO GIÁ CÔNG KHAI', labelEn: 'PRICING' },
  ];

  return (
    <header id="app-header" className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="cursor-pointer select-none group"
        >
          <Logo size="md" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`font-sans text-sm font-medium tracking-wide transition-colors py-2 relative ${
                  isActive 
                    ? 'text-brand-red' 
                    : 'text-gray-600 hover:text-brand-red'
                }`}
              >
                {language === 'vi' ? item.labelVi : item.labelEn}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-red rounded" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Selector Selector */}
          <div className="flex items-center border border-gray-200 rounded p-1 bg-gray-50 text-xs">
            <button 
              onClick={() => setLanguage('vi')}
              className={`px-3 py-1 font-bold rounded transition-colors ${
                language === 'vi' 
                  ? 'bg-brand-red text-white shadow-sm' 
                  : 'text-gray-500 hover:text-brand-red'
              }`}
            >
              TIẾNG VIỆT
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 font-bold rounded transition-colors ${
                language === 'en' 
                  ? 'bg-brand-red text-white shadow-sm' 
                  : 'text-gray-500 hover:text-brand-red'
              }`}
            >
              ENGLISH
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Language Button toggle */}
          <button 
            onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}
            className="p-2 border border-gray-200 rounded text-gray-700 bg-gray-50 flex items-center gap-1 text-xs font-bold"
          >
            <Globe className="h-4 w-4 text-brand-red" />
            <span className="uppercase">{language}</span>
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-900 hover:bg-gray-100 rounded"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-200 shadow-lg px-4 py-6 z-40 transition-all duration-300">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left font-semibold text-base py-2 border-b border-gray-100 last:border-0 ${
                  currentPage === item.id ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
                }`}
              >
                {language === 'vi' ? item.labelVi : item.labelEn}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
