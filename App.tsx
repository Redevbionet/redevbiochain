import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ChainsGrid from './components/ChainsGrid';
import ComparisonSection from './components/ComparisonSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-brand-500/30 selection:text-brand-200">
      <Header />
      <main>
        <Hero />
        <ChainsGrid />
        <ComparisonSection />
        {/* Features/Platform Sections could go here if more text was provided */}
        <Newsletter />
      </main>
      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;