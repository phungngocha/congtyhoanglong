import React from 'react';
import { Factory, Menu, X, Globe } from 'lucide-react';
import { PageId, Language } from '../types';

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
    { id: 'services' as PageId, labelVi: 'HỆ SINH THÁI SẢN XUẤT', labelEn: 'ECOSYSTEM' },
    { id: 'projects_careers' as PageId, labelVi: 'DỰ ÁN & TUYỂN DỤNG', labelEn: 'PROJECTS & CAREERS' },
  ];

  return (
    <header id="app-header" className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="p-2 bg-industrial-blue-900 rounded text-white group-hover:bg-industrial-blue-600 transition-colors">
            <Factory className="h-6 w-6" />
          </div>
          <span className="font-sans font-bold text-2xl tracking-tight text-industrial-blue-900">
            HOANG LONG
          </span>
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
                    ? 'text-industrial-blue-600' 
                    : 'text-gray-600 hover:text-industrial-blue-600'
                }`}
              >
                {language === 'vi' ? item.labelVi : item.labelEn}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-industrial-blue-600 rounded" />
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
                  ? 'bg-industrial-blue-900 text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              TIẾNG VIỆT
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 font-bold rounded transition-colors ${
                language === 'en' 
                  ? 'bg-industrial-blue-900 text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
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
            <Globe className="h-4 w-4 text-industrial-blue-600" />
            <span className="uppercase">{language}</span>
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-industrial-blue-900 hover:bg-gray-100 rounded"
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
                  currentPage === item.id ? 'text-industrial-blue-600' : 'text-gray-700 hover:text-industrial-blue-600'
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
