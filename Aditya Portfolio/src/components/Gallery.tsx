import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Eye, Sliders, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { photos } from '../data';
import { Photo } from '../types';

interface GalleryProps {
  showGridOverlay: boolean;
}

export default function Gallery({ showGridOverlay }: GalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Landscape' | 'Architecture' | 'Minimalist' | 'Composition'>('All');
  const [showPhotoGridLines, setShowPhotoGridLines] = useState(false);

  const categories = ['All', 'Landscape', 'Architecture', 'Minimalist', 'Composition'];

  // Handle keyboard navigation inside modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;

      const filteredPhotos = photos.filter(
        (photo) => activeCategory === 'All' || photo.category === activeCategory
      );
      const currentIndex = filteredPhotos.findIndex((p) => p.id === selectedPhoto.id);

      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      } else if (e.key === 'ArrowRight' && currentIndex < filteredPhotos.length - 1) {
        setSelectedPhoto(filteredPhotos[currentIndex + 1]);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setSelectedPhoto(filteredPhotos[currentIndex - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, activeCategory]);

  const filteredPhotos = photos.filter((photo) => {
    if (activeCategory === 'All') return true;
    return photo.category === activeCategory;
  });

  const triggerNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = filteredPhotos.findIndex((p) => p.id === selectedPhoto.id);
    if (currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1]);
    }
  };

  const triggerPrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPhoto) return;
    const currentIndex = filteredPhotos.findIndex((p) => p.id === selectedPhoto.id);
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1]);
    }
  };

  return (
    <section
      id="gallery"
      className="relative min-h-screen py-24 bg-zinc-950 border-t border-zinc-900"
      aria-label="Photography work portfolio"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-500 mb-2">
            <span>[ SECTION 05 ]</span>
            <span className="text-zinc-600">/</span>
            <span>FINE ART GALLERY</span>
          </div>
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-white tracking-tight">
            DARK-THEMED PHOTOGRAPHY
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl font-sans text-sm md:text-base leading-relaxed">
            A moody, high-contrast digital visual showcase. Photographed by Aditya across pristine spots of Dehradun and surrounding valleys, tracking lines of natural composition.
          </p>
        </div>

        {/* Filter Selection Tabs */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-12 border-b border-zinc-900 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 font-mono text-[10px] md:text-xs tracking-widest border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-white rounded ${
                activeCategory === cat
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 font-semibold'
                  : 'bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {cat.toUpperCase()} [{photos.filter(p => cat === 'All' || p.category === cat).length}]
            </button>
          ))}
        </div>

        {/* Photography Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer aspect-[3/4] bg-zinc-900 border border-zinc-900 hover:border-zinc-700 rounded-lg overflow-hidden shrink-0 shadow-lg focus-within:ring-2 focus-within:ring-amber-500"
                onClick={() => setSelectedPhoto(photo)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedPhoto(photo);
                  }
                }}
                aria-label={`Open photo detailed viewer for ${photo.title}`}
              >
                {/* Image */}
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Grid guidelines simulated on layout cards when general grid active */}
                {(showGridOverlay) && (
                  <div className="absolute inset-x-4 inset-y-4 border border-teal-500/20 pointer-events-none" />
                )}

                {/* Overlaid Title Panel */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-mono text-[9px] text-amber-500 tracking-wider uppercase mb-1">
                    [ {photo.category} ]
                  </span>
                  <h3 className="font-sans font-bold text-base text-white tracking-tight">
                    {photo.title}
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                    <span className="font-sans text-[10px] text-zinc-400 font-medium truncate">
                      {photo.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Photo Detail Modal with Camera Meta Data */}
        <AnimatePresence>
          {selectedPhoto && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setSelectedPhoto(null);
                  setShowPhotoGridLines(false);
                }}
                className="fixed inset-0 bg-black/95 backdrop-blur-md"
              />

              {/* Modal Content container layout */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden max-w-5xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-label={`Detailed photography card for ${selectedPhoto.title}`}
              >
                {/* Large high contrast Photo Display Panel (Col: 7) */}
                <div className="lg:col-span-7 relative bg-black flex items-center justify-center min-h-[300px] md:min-h-[450px]">
                  
                  <img
                    src={selectedPhoto.url}
                    alt={selectedPhoto.title}
                    className="w-full h-full max-h-[85vh] object-contain select-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dynamic rule of thirds layout overlay checklist inside photo preview */}
                  {showPhotoGridLines && (
                    <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 animate-fade-in">
                      <div className="border-r border-b border-dashed border-amber-500/45" />
                      <div className="border-r border-b border-dashed border-amber-500/45" />
                      <div className="border-b border-dashed border-amber-500/45" />
                      <div className="border-r border-b border-dashed border-amber-500/45" />
                      <div className="border-r border-b border-dashed border-amber-500/45" />
                      <div className="border-b border-dashed border-amber-500/45" />
                      <div className="border-r border-dashed border-amber-500/45" />
                      <div className="border-r border-dashed border-amber-500/45" />
                      <div />
                    </div>
                  )}

                  {/* Left / Right Arrow buttons */}
                  <button
                    onClick={triggerPrevPhoto}
                    disabled={filteredPhotos.findIndex((p) => p.id === selectedPhoto.id) === 0}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white disabled:opacity-20 transition-all focus:outline-none focus:ring-1 focus:ring-white"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={triggerNextPhoto}
                    disabled={filteredPhotos.findIndex((p) => p.id === selectedPhoto.id) === filteredPhotos.length - 1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white disabled:opacity-20 transition-all focus:outline-none focus:ring-1 focus:ring-white"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Metadata & Technical specs reading panel (Col: 5) */}
                <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-zinc-900">
                  <div>
                    {/* Header tags */}
                    <div className="flex justify-between items-center border-b border-zinc-900 pb-4 mb-6">
                      <span className="font-mono text-[9px] text-amber-500 tracking-wider font-semibold uppercase">
                        [ EXIF DATA REPORT ]
                      </span>
                      <button
                        onClick={() => {
                          setSelectedPhoto(null);
                          setShowPhotoGridLines(false);
                        }}
                        className="p-1 px-3 bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 rounded font-mono text-[9px] uppercase transition-all"
                        aria-label="Close photo detailed viewer"
                      >
                        CLOSE [ESC]
                      </button>
                    </div>

                    <h3 className="font-sans font-bold text-2xl text-white uppercase tracking-tight">
                      {selectedPhoto.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mt-2 text-zinc-500 mb-6">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="font-sans text-xs font-semibold">{selectedPhoto.location}</span>
                    </div>

                    <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed mb-6">
                      {selectedPhoto.description}
                    </p>

                    {/* Camera Spec Cards */}
                    <div className="p-4 rounded-lg bg-zinc-900/30 border border-zinc-900 space-y-3.5">
                      <div className="flex items-center gap-3">
                        <Camera className="w-4 h-4 text-zinc-500 shrink-0" />
                        <div className="flex flex-col">
                          <span className="font-mono text-[9px] text-zinc-650 uppercase">CAMERA BODY</span>
                          <span className="font-sans font-semibold text-xs text-white">{selectedPhoto.camera || 'SONY ILCE-7RM3'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 border-t border-zinc-900/60 pt-3">
                        <Sliders className="w-4 h-4 text-zinc-500 shrink-0" />
                        <div className="flex flex-col">
                          <span className="font-mono text-[9px] text-zinc-650 uppercase">LENS SPECS</span>
                          <span className="font-sans font-semibold text-xs text-white">{selectedPhoto.lens || 'FE 24-70mm F2.8 GM'}</span>
                        </div>
                      </div>

                      {/* Aperture / Shutter grid columns */}
                      <div className="grid grid-cols-3 gap-2 border-t border-zinc-900/60 pt-3">
                        <div className="flex flex-col">
                          <span className="font-mono text-[9px] text-zinc-650 uppercase">SHUTTER</span>
                          <span className="font-sans font-bold text-xs text-white mt-0.5">{selectedPhoto.shutter || '1/125s'}</span>
                        </div>
                        <div className="flex flex-col border-l border-zinc-900/60 pl-2">
                          <span className="font-mono text-[9px] text-zinc-650 uppercase">APERTURE</span>
                          <span className="font-sans font-bold text-xs text-white mt-0.5">{selectedPhoto.aperture || 'f/4.0'}</span>
                        </div>
                        <div className="flex flex-col border-l border-zinc-900/60 pl-2">
                          <span className="font-mono text-[9px] text-zinc-650 uppercase">ISO RATIO</span>
                          <span className="font-sans font-bold text-xs text-amber-500 mt-0.5">ISO {selectedPhoto.iso || 100}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Photographic Composition Grid Toggle */}
                  <div className="mt-8 border-t border-zinc-900 pt-6">
                    <button
                      onClick={() => setShowPhotoGridLines(!showPhotoGridLines)}
                      className={`w-full py-2.5 rounded border font-mono text-[10px] tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                        showPhotoGridLines
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                          : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-300'
                      }`}
                    >
                      <span>{showPhotoGridLines ? 'HIDE GRID ALIGNMENT' : 'PROJECT THIRD-RULES GRID'}</span>
                    </button>
                    <span className="font-sans text-[10px] text-zinc-500 block text-center mt-2 leading-normal">
                      Toggle rule of thirds overlay to analyze composition and perspective balances.
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
