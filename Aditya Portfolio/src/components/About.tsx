import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, Layout, Sparkles, Grid } from 'lucide-react';
import { experiences, education, personalInfo } from '../data';

interface AboutProps {
  showGridOverlay: boolean;
}

export default function About({ showGridOverlay }: AboutProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 bg-zinc-950 border-t border-zinc-900"
      aria-label="About and professional journey"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 relative">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-500 mb-2">
            <span>[ SECTION 02 ]</span>
            <span className="text-zinc-600">/</span>
            <span>PROFESSIONAL TIMELINE</span>
          </div>
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-white tracking-tight">
            THE BIOGRAPHY & JOURNEY
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl font-sans text-sm md:text-base leading-relaxed">
            Bridging B.Sc. Computer Science logic with premium publication layouts. Aditya has been compiling journals, designing textbooks, and capturing architectural proportions across Northern India.
          </p>
          
          {showGridOverlay && (
            <div className="absolute -top-4 right-0 font-mono text-[9px] text-amber-500 border border-amber-500/20 px-2 py-0.5 bg-amber-500/5">
              H2: B-ALIGN SNAP [32px LINE HEIGHT]
            </div>
          )}
        </div>

        {/* Narrative & Visual Concept Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
          <div className="p-8 rounded-lg bg-zinc-900/40 border border-zinc-900 flex flex-col justify-between h-full hover:border-zinc-800 transition-colors">
            <div>
              <Layout className="w-8 h-8 text-amber-500/80 mb-6" />
              <h3 className="font-sans font-bold text-xl text-white mb-4">
                Composition as a Digital Blueprint
              </h3>
              <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed mb-6">
                "Typesetting isn't just about dumping words on paper. It's the balance of negative space, mathematical proportion of columns, and proper readability vectors. Coming from a Computer Science background, I treat document matrices as living code – every style sheet, parent page, and vertical baseline grid must align with absolute mathematical precision."
              </p>
            </div>
            <div className="border-t border-zinc-900/80 pt-4 flex gap-4 mt-auto">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-zinc-500 uppercase">CURRENTLY INVESTED</span>
                <span className="font-sans font-semibold text-xs text-zinc-300">Textbook Layout & MathType Engineering</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-lg bg-zinc-900/40 border border-zinc-900 flex flex-col justify-between h-full hover:border-zinc-800 transition-colors">
            <div>
              <Sparkles className="w-8 h-8 text-amber-500/80 mb-6" />
              <h3 className="font-sans font-bold text-xl text-white mb-4">
                Photography as Environmental Grid-play
              </h3>
              <p className="font-sans text-xs md:text-sm text-zinc-400 leading-relaxed mb-6">
                "My photography is the physical manifestation of my compositor mind. When I look through my viewfinder, I search for organic grid layouts, leading architectural lines, and dynamic typographic balances existing in the wild. Working in low-key twilight profiles allows me to emphasize pure geometric structure, where shadow frames detail and light guides focus."
              </p>
            </div>
            <div className="border-t border-zinc-900/80 pt-4 flex gap-4 mt-auto">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] text-zinc-500 uppercase">PRIMARY INSTRUMENT</span>
                <span className="font-sans font-semibold text-xs text-zinc-300">Sony Alpha Mirrorless Core Series</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls for Timelines */}
        <div className="flex gap-4 border-b border-zinc-900 pb-0.5 mb-12">
          <button
            onClick={() => setActiveTab('experience')}
            className={`pb-4 px-2 font-mono text-xs tracking-widest relative uppercase transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white ${
              activeTab === 'experience' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
            aria-selected={activeTab === 'experience'}
            role="tab"
          >
            <span className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5" />
              WORK EXPERIENCE [{experiences.length}]
            </span>
            {activeTab === 'experience' && (
              <motion.div
                layoutId="aboutTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`pb-4 px-2 font-mono text-xs tracking-widest relative uppercase transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white ${
              activeTab === 'education' ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
            aria-selected={activeTab === 'education'}
            role="tab"
          >
            <span className="flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" />
              ACADEMIC TIMELINE [{education.length}]
            </span>
            {activeTab === 'education' && (
              <motion.div
                layoutId="aboutTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500"
              />
            )}
          </button>
        </div>

        {/* Timeline Content cards */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {activeTab === 'experience' ? (
              <motion.div
                key="experience-panel"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                role="tabpanel"
                aria-label="Work Experience timeline"
                className="space-y-8"
              >
                {experiences.map((exp, index) => (
                  <div
                    key={exp.id}
                    className="relative pl-8 md:pl-12 border-l border-zinc-900 group hover:border-amber-500/50 transition-colors py-2"
                  >
                    {/* Timeline Node Point */}
                    <div className="absolute -left-[6px] top-6 w-3 h-3 rounded-full bg-zinc-950 border border-zinc-800 group-hover:border-amber-500/80 group-hover:bg-amber-500/20 transition-all duration-300 flex items-center justify-center">
                      {exp.current && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-4">
                        <span className="font-mono text-xs text-amber-500/90 font-medium block mb-1">
                          {exp.period.toUpperCase()}
                        </span>
                        <h4 className="font-sans font-bold text-xl text-white group-hover:text-amber-400 transition-colors">
                          {exp.role}
                        </h4>
                        <span className="font-sans text-xs text-zinc-400 font-medium mt-1 inline-block">
                          {exp.company}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-600 block mt-1">
                          [{exp.location.toUpperCase()}]
                        </span>
                      </div>

                      <div className="lg:col-span-8">
                        <ul className="space-y-2.5">
                          {exp.points.map((pt, ptIdx) => (
                            <li key={ptIdx} className="flex items-start gap-2.5 font-sans text-xs md:text-sm text-zinc-400 leading-relaxed">
                              <span className="text-amber-500 font-bold mt-1.5 font-mono text-[9px] select-none">▶</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education-panel"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                role="tabpanel"
                aria-label="Academic history list"
                className="space-y-8"
              >
                {education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className="relative pl-8 md:pl-12 border-l border-zinc-900 group hover:border-amber-500/50 transition-all py-2"
                  >
                    {/* Timeline Node Point */}
                    <div className="absolute -left-[6px] top-6 w-3 h-3 rounded-full bg-zinc-950 border border-zinc-800 group-hover:border-amber-500/80 group-hover:bg-amber-500/20 transition-all duration-300 flex items-center justify-center">
                      <GraduationCap className="w-1.5 h-1.5 text-zinc-500 group-hover:text-amber-400" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-4">
                        <span className="font-mono text-xs text-amber-500/95 font-medium block mb-1">
                          {edu.year}
                        </span>
                        <h4 className="font-sans font-bold text-xl text-white group-hover:text-amber-400 transition-colors">
                          {edu.degree}
                        </h4>
                        <span className="font-sans text-xs text-zinc-400 font-medium block mt-1">
                          {edu.institution}
                        </span>
                      </div>

                      <div className="lg:col-span-8 flex items-center">
                        <p className="font-sans text-sm text-zinc-500 italic max-w-xl">
                          Completed successfully at {edu.institution} in {edu.location}. Formulated computational models alongside core typography/typesetting studies.
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
