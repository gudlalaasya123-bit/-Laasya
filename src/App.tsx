import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import OnboardingView from './components/OnboardingView';
import FarmerView from './components/FarmerView';
import CollectorView from './components/CollectorView';
import MarketView from './components/MarketView';
import ScienceLabView from './components/ScienceLabView';
import { Role, WasteListing } from './types';
import { INITIAL_LISTINGS } from './data';
import { ArrowLeft, Phone, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('onboarding');
  const [language, setLanguage] = useState<string>('English');
  const [listings, setListings] = useState<WasteListing[]>(INITIAL_LISTINGS);
  const [cartCount, setCartCount] = useState<number>(0);

  const addListing = (newListing: WasteListing) => {
    setListings((prev) => [newListing, ...prev]);
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-emerald-50/20 text-slate-800 selection:bg-emerald-500/20 select-none">
      {/* Dynamic Persistent Header */}
      <Header
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        language={language}
        setLanguage={setLanguage}
        cartCount={cartCount}
      />

      {/* Main Workspace content */}
      <main className="flex-grow">
        {currentRole === 'onboarding' && (
          <OnboardingView 
            onSelectRole={setCurrentRole} 
            language={language} 
          />
        )}
        
        {currentRole === 'farmer' && (
          <FarmerView 
            listings={listings} 
            addListing={addListing} 
            language={language} 
          />
        )}
        
        {currentRole === 'collector' && (
          <CollectorView 
            language={language} 
          />
        )}
        
        {currentRole === 'buyer' && (
          <MarketView 
            onAddToCart={handleAddToCart} 
            language={language} 
          />
        )}
        
        {currentRole === 'science' && (
          <ScienceLabView />
        )}
      </main>

      {/* Persistent Addback Toolbar on every active sub-page to strictly respect user prompt! */}
      {currentRole !== 'onboarding' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-emerald-950/95 backdrop-blur text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-4 text-xs font-bold border border-emerald-700/60 animate-in slide-in-from-bottom-2 duration-300">
          <button 
            onClick={() => setCurrentRole('onboarding')}
            className="flex items-center gap-1.5 hover:text-amber-300 transition-colors uppercase tracking-wider outline-none"
            id="floating-addback-option"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Role Selection</span>
          </button>
          
          <div className="h-4 w-[1px] bg-emerald-800" />
          
          <div className="flex items-center gap-1 text-slate-300 font-normal">
            <Phone className="w-3 h-3 text-emerald-400" />
            <span>Eco Toll-Free: <strong className="text-amber-300 font-bold font-mono">1800-309-7243</strong></span>
          </div>
        </div>
      )}

      {/* Dynamic Persistent Footer */}
      <Footer language={language} />
    </div>
  );
}
