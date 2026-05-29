import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, Language } from './types';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import ProjectsCareersContactView from './components/ProjectsCareersContactView';
import Footer from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<PageId>('home');
  const [language, setLanguage] = React.useState<Language>('vi');

  // Unified layout container with dynamic content transition setup
  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} language={language} />;
      case 'services':
        return <ServicesView language={language} />;
      case 'projects_careers':
        return <ProjectsCareersContactView language={language} />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col selection:bg-industrial-blue-600 selection:text-white">
      {/* Dynamic Header */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        language={language} 
        setLanguage={setLanguage} 
      />

      {/* Main Content Space with AnimatePresence Page Transition */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderCurrentView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Dynamic Footing */}
      <Footer setCurrentPage={setCurrentPage} language={language} />

      {/* Subdued Back to Top quick widget */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-40 bg-industrial-blue-900 border border-white/10 text-white p-3 rounded shadow hover:bg-industrial-blue-600 transition-colors hidden sm:block font-mono text-xs font-bold"
      >
        TOP &uarr;
      </button>
    </div>
  );
}
