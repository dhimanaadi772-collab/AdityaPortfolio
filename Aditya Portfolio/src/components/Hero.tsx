import React from 'react';
import { motion } from 'motion/react';
import { Focus, Camera, ArrowDown, Layout, CornerRightDown } from 'lucide-react';
import { personalInfo } from '../data';
import heroImage from './images/image.png';

interface HeroProps {
  showGridOverlay: boolean;
}

export default function Hero({ showGridOverlay }: HeroProps) {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  return (
    <section
      id="home"
      className="relative min-h-screen bg-zinc-950 pt-28 flex flex-col justify-center overflow-hidden"
      aria-label="Welcome section"
    >
      {/* Background Subtle Layout Grid Indicators */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-10 w-40 h-[1px] bg-zinc-800" />
        <div className="absolute top-1/2 left-24 w-12 h-[1px] bg-zinc-800" />
        <div className="absolute bottom-1/4 right-10 w-52 h-[1px] bg-zinc-800" />
        <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-zinc-900/50" />
        <div className="absolute top-0 bottom-0 right-12 w-[1px] bg-zinc-900/50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Typographic Left Panel */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Layout Specs Tag */}
          <div className="inline-flex items-center gap-2 mb-6 self-start">
            <span className="h-[1px] w-8 bg-amber-500/80" />
            <span className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">
              [ SPECIFICATION SHEET 01 / COMPOSITOR ]
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none">
              {personalInfo.name.toUpperCase()}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm md:text-base text-zinc-400"
          >
            <span className="text-white">{personalInfo.title}</span>
            <span className="text-zinc-700">•</span>
            <span className="flex items-center gap-1">
              <Camera className="w-4 h-4 text-zinc-500" /> Passionate Photographer
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="mt-8 text-zinc-400 font-sans text-base md:text-lg leading-relaxed max-w-xl">
              {personalInfo.summary}
            </p>
          </motion.div>

          {/* Interactive Specifications Panel (Only visible or colored when grid overlay is on) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className={`mt-8 p-4 rounded border font-mono text-[11px] tracking-wider transition-all duration-500 max-w-lg ${
              showGridOverlay
                ? 'bg-amber-500/5 border-amber-500/20 text-amber-500/90'
                : 'bg-zinc-900/10 border-zinc-900 text-zinc-600'
            }`}
          >
            <div className="flex justify-between border-b pb-1.5 mb-1.5 transition-colors border-current">
              <span>CANVAS TYPE : DESKTOP VIEWPORT</span>
              <span>SCALE: 1:1</span>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1">
              <div className="flex justify-between">
                <span>GRID:</span>
                <span className="text-zinc-500">12 COLUMN SYMMETRIC</span>
              </div>
              <div className="flex justify-between">
                <span>MARGINS:</span>
                <span className="text-zinc-500">48px (FLUID)</span>
              </div>
              <div className="flex justify-between">
                <span>LEADING RATIO:</span>
                <span className="text-zinc-500">1.618 (GOLDEN)</span>
              </div>
              <div className="flex justify-between">
                <span>FOCUS ELEMENT:</span>
                <span className="text-zinc-500">LIGHT & SHADOW</span>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={() => handleScrollTo('gallery')}
              className="px-6 py-3.5 bg-white text-black hover:bg-zinc-200 font-mono text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-white rounded"
            >
              <Camera className="w-4 h-4" />
              <span>EXPLORE PHOTOGRAPHY</span>
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-3.5 bg-zinc-900 border border-zinc-800 text-white hover:border-zinc-500 hover:bg-zinc-800/80 font-mono text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-zinc-500 rounded"
            >
              <span>INQUIRE COLLAB</span>
              <CornerRightDown className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Viewfinder Right Panel */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-square bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden group">
            {/* Viewfinder Overlay */}
            <div className="absolute inset-4 border border-zinc-900 pointer-events-none flex flex-col justify-between p-4 z-20">
              {/* Four corner marks */}
              <div className="flex justify-between">
                <div className="w-3 h-3 border-t-2 border-l-2 border-zinc-500" />
                <div className="w-3 h-3 border-t-2 border-r-2 border-zinc-500" />
              </div>

              {/* Center focus bracket */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <Focus className="w-8 h-8 text-amber-500/80 animate-pulse" />
              </div>

              <div className="flex justify-between">
                <div className="w-3 h-3 border-b-2 border-l-2 border-zinc-500" />
                <div className="w-3 h-3 border-b-2 border-r-2 border-zinc-500" />
              </div>
            </div>

            {/* Viewfinder Data Readout */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center font-mono text-[9px] text-zinc-400 bg-zinc-950/80 backdrop-blur-xs px-3 py-1 border border-zinc-900 rounded">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                REC 00:14
              </span>
              <span>1/125s</span>
              <span>f/2.8</span>
              <span className="text-amber-400 font-bold">ISO 100</span>
            </div>

            {/* Hero Lens Image */}
            <img
              src={heroImage}
              alt="Close-up of camera lens with blue/amber coatings representing fine-art photography and glass metrics"
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000 ease-out scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />

            {/* Grid overlay rules on image */}
            <div className={`absolute inset-0 z-10 grid grid-cols-3 grid-rows-3 pointer-events-none transition-all duration-500 ${showGridOverlay ? 'opacity-40' : 'opacity-10'}`}>
              <div className="border-r border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-r border-b border-white/60" />
              <div className="border-b border-white/60" />
              <div className="border-r border-white/60" />
              <div className="border-r border-white/60" />
              <div />
            </div>
          </div>
        </div>
      </div>

      {/* Downward Navigation Anchor indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <button
          onClick={() => handleScrollTo('about')}
          className="flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors focus:outline-none"
          aria-label="Scroll down to About Section"
        >
          <span className="font-mono text-[8px] tracking-widest uppercase">SCROLL</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-zinc-600" />
        </button>
      </div>
    </section>
  );
}
