import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsMatrix from './components/SkillsMatrix';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showGridOverlay, setShowGridOverlay] = useState(false);

  // Esc keyboard shortcut to close overlays or turn off the guide system
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if (e.key === 'g' || e.key === 'G') {
        // Toggle layout specs grid via 'G' shortcut
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          setShowGridOverlay((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-350 selection:bg-amber-500 selection:text-black font-sans overflow-x-hidden antialiased">
      
      {/* Dynamic Layout Guideline Overlay Background */}
      {showGridOverlay && (
        <div className="fixed inset-0 z-45 pointer-events-none overflow-hidden select-none">
          {/* 12-Column Grid Lines */}
          <div className="max-w-7xl mx-auto px-6 h-full grid grid-cols-12 gap-6 opacity-30">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="h-full border-x border-dashed border-amber-500/10 bg-amber-500/[0.005]" />
            ))}
          </div>

          {/* Quick specs diagnostic bar */}
          <div className="absolute top-24 left-6 bg-amber-500/90 text-black font-mono text-[9px] font-bold px-2.5 py-1 z-50 rounded shadow-lg uppercase animate-pulse">
            [ LAYOUT GRIDS: ACTIVE • HOTKEY [G] TO TOGGLE ]
          </div>
        </div>
      )}

      {/* Primary Header/Navbar */}
      <Navbar showGridOverlay={showGridOverlay} setShowGridOverlay={setShowGridOverlay} />

      {/* Main Pages structure */}
      <main id="main-content" className="relative">
        
        {/* Welcome Section */}
        <Hero showGridOverlay={showGridOverlay} />

        {/* Timelines and Narrative */}
        <About showGridOverlay={showGridOverlay} />

        {/* Skills Matrix Bento Grid */}
        <SkillsMatrix showGridOverlay={showGridOverlay} />

        {/* InDesign Layout Portfolios */}
        <Projects showGridOverlay={showGridOverlay} />

        {/* Dark-themed Fine Art Photography Gallery */}
        <Gallery showGridOverlay={showGridOverlay} />

        {/* Contact and Local History logs form */}
        <Contact />

      </main>

      {/* Bottom Footer block */}
      <Footer />

    </div>
  );
}
