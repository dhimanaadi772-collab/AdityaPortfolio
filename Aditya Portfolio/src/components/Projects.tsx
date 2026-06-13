import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Layers, Type, CheckCircle, ArrowUpRight, Grid } from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  showGridOverlay: boolean;
}

export default function Projects({ showGridOverlay }: ProjectsProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Toggle Project Details modal
  const selectedProject = projects.find(p => p.id === selectedProjectId);

  return (
    <section
      id="projects"
      className="relative min-h-screen py-24 bg-zinc-950 border-t border-zinc-900"
      aria-label="Editorial Layout projects showcase"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-500 mb-2">
            <span>[ SECTION 04 ]</span>
            <span className="text-zinc-600">/</span>
            <span>PUBLISHING GRAPHICS</span>
          </div>
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-white tracking-tight">
            EDITORIAL LAYOUT SHOWCASE
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl font-sans text-sm md:text-base leading-relaxed">
            Realized publications and layouts engineered by Aditya. Highly detailed design sheets showing grids, typographical systems, and standard parent page ratios.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-zinc-900/10 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 rounded-xl overflow-hidden flex flex-col group"
              onMouseEnter={() => setHoveredProjectId(project.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
            >
              {/* Project Image & Grid Simulation Header */}
              <div className="relative h-64 overflow-hidden bg-zinc-950 border-b border-zinc-900">
                
                {/* Simulated Margins Indicator Grid Lines */}
                <div className="absolute inset-x-6 inset-y-6 border border-zinc-805 pointer-events-none flex flex-col justify-between p-3">
                  <div className="flex justify-between font-mono text-[8px] text-zinc-600">
                    <span>M: 24px</span>
                    <span>X: SYMMETRIC</span>
                  </div>
                  <div className="flex justify-between font-mono text-[8px] text-zinc-600">
                    <span>GRID SPEC</span>
                    <span>1:1</span>
                  </div>
                </div>

                {/* Main cover portrait */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Diagnostic horizontal lines (Simulating InDesign baselines) when hovered or grid-active */}
                <div
                  className={`absolute inset-0 pointer-events-none flex flex-col justify-between py-4 opacity-0 transition-opacity duration-300 ${
                    hoveredProjectId === project.id || showGridOverlay ? 'opacity-100' : ''
                  }`}
                >
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-full h-[1px] bg-sky-500/20" />
                  ))}
                </div>

                {/* Details Trigger Card Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-zinc-950/95 backdrop-blur-md text-white border border-zinc-850 px-3 py-1 font-mono text-[9px] tracking-widest rounded-full uppercase">
                    [ COMPOSITED DESIGN ]
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-amber-500/80" />
                  <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                    TYPESETTED VOLUME
                  </span>
                </div>

                <h3 className="font-sans font-bold text-2xl text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight">
                  {project.title}
                </h3>
                
                <h4 className="font-sans font-medium text-xs text-zinc-400 mt-1 italic">
                  {project.subtitle}
                </h4>

                <p className="mt-4 text-zinc-400 font-sans text-xs md:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Specs Pill List */}
                <div className="grid grid-cols-2 gap-4 border-t border-zinc-900 pt-6 mt-auto">
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] text-zinc-600 uppercase flex items-center gap-1">
                      <Grid className="w-3 h-3" /> Grid Ratio
                    </span>
                    <span className="font-sans font-semibold text-xs text-zinc-300 mt-1">
                      {project.gridSystem}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] text-zinc-600 uppercase flex items-center gap-1">
                      <Type className="w-3 h-3" /> Primary Typeface
                    </span>
                    <span className="font-sans font-semibold text-xs text-zinc-300 mt-1">
                      {project.typefaceUsed}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProjectId(project.id)}
                  className="mt-8 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-mono text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-zinc-500 rounded"
                >
                  <span>STUDY LAYOUT SPECS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Layout Specification Modal Drawer */}
        <AnimatePresence>
          {selectedProjectId && selectedProject && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              {/* Back Drop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProjectId(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              />

              {/* Modal Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden max-w-2xl w-full z-10 shadow-2xl p-6 md:p-8"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-project-title"
              >
                {/* Header specs */}
                <div className="flex justify-between items-center border-b border-zinc-900 pb-4 mb-6">
                  <div className="flex items-center gap-2 font-mono text-[9px] text-amber-500 uppercase tracking-widest">
                    <span>[ DEPOSITED SPECIFICATION ]</span>
                  </div>
                  <button
                    onClick={() => setSelectedProjectId(null)}
                    className="p-1 px-3 bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700 rounded font-mono text-[10px] uppercase transition-all"
                  >
                    CLOSE [ESC]
                  </button>
                </div>

                <div className="relative">
                  <h3 id="modal-project-title" className="font-sans font-bold text-2xl text-white uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 mt-1 inline-block">
                    {selectedProject.subtitle}
                  </span>

                  {/* Blueprint Specifications Grid */}
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-zinc-900/30 border border-zinc-900 font-mono text-[11px] text-zinc-400 mt-6 md:grid-cols-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-zinc-600 block mb-0.5">GRID ENGINE</span>
                      <span className="text-white font-semibold text-xs truncate">{selectedProject.gridSystem}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-zinc-600 block mb-0.5">PRIMARY TYPE</span>
                      <span className="text-white font-semibold text-xs truncate">{selectedProject.typefaceUsed}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-zinc-600 block mb-0.5">BLEED PROFILE</span>
                      <span className="text-white font-semibold text-xs">3.00 mm (PRINT)</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-zinc-600 block mb-0.5">PRODUCTION</span>
                      <span className="text-white font-semibold text-xs">PDF/X compliant</span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <span className="font-mono text-[10px] text-zinc-500 tracking-wider uppercase block mb-3">
                      KEY INTEGRATED FEATURES
                    </span>
                    <ul className="space-y-3">
                      {selectedProject.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Blueprint Graphics placeholder representing structure */}
                  <div className="mt-8 border border-zinc-900 border-dashed p-6 rounded-lg flex flex-col items-center justify-center bg-zinc-950 text-center">
                    <Layers className="w-8 h-8 text-zinc-700 animate-pulse mb-3" />
                    <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                      INDESIGN DOCUMENT PRE-FLIGHT CHECKS PASSED
                    </span>
                    <p className="font-sans text-[11px] text-zinc-600 max-w-sm mt-1">
                      No overset text detected. Font embedding checklist complete. Color profile: CMYK FOGRA39. Baseline grid locked.
                    </p>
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
