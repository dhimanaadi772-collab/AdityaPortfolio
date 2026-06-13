import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Grid, Eye, EyeOff } from 'lucide-react';
import { personalInfo } from '../data';

interface NavbarProps {
  showGridOverlay: boolean;
  setShowGridOverlay: (show: boolean) => void;
}

export default function Navbar({ showGridOverlay, setShowGridOverlay }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About & Journey', id: 'about' },
    { label: 'Skills Grid', id: 'skills' },
    { label: 'Editorial layouts', id: 'projects' },
    { label: 'Dark Gallery', id: 'gallery' },
    { label: 'Inquire', id: 'contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900/50 py-4 shadow-xl shadow-black/10'
          : 'bg-transparent py-6'
      }`}
      aria-label="Primary Navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <button
          onClick={() => scrollToSection('home')}
          className="group flex flex-col items-start focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-2"
          aria-label="Aditya Dhiman home"
        >
          <span className="font-sans font-bold tracking-wider text-xl text-white group-hover:text-zinc-300 transition-colors">
            {personalInfo.name.toUpperCase()}
          </span>
          <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase mt-0.5 group-hover:text-zinc-400">
            [INDESIGN COMPOSITOR]
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-4 py-2 font-mono text-xs tracking-wider transition-colors hover:text-white rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                activeSection === item.id ? 'text-white' : 'text-zinc-400'
              }`}
            >
              {item.label.toUpperCase()}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-4 right-4 h-0.5 bg-white"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}

          {/* Grid Overlay Toggle */}
          <button
            onClick={() => setShowGridOverlay(!showGridOverlay)}
            className={`ml-4 flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono text-[10px] tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              showGridOverlay
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300'
            }`}
            title="Toggle interactive typography layout spec-grid"
            aria-pressed={showGridOverlay}
          >
            {showGridOverlay ? (
              <>
                <EyeOff className="w-3 h-3" />
                <span>GRID: ON</span>
              </>
            ) : (
              <>
                <Grid className="w-3 h-3" />
                <span>GRID: OFF</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Navbar Actions */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Grid Toggle */}
          <button
            onClick={() => setShowGridOverlay(!showGridOverlay)}
            className={`p-2 rounded border transition-all ${
              showGridOverlay
                ? 'bg-amber-400/10 border-amber-400/20 text-amber-400'
                : 'bg-zinc-900/50 border-zinc-800 text-zinc-400'
            }`}
            aria-label="Toggle structural grid specification"
          >
            <Grid className="w-4 h-4" />
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-zinc-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded"
            aria-expanded={isOpen}
            aria-label="Main menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 w-full bg-zinc-950 border-b border-zinc-900 py-6 px-6 shadow-2xl block md:hidden z-40"
        >
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`py-2 text-left font-mono text-xs tracking-widest border-b border-zinc-900/50 pb-2 ${
                  activeSection === item.id ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {item.label.toUpperCase()}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
