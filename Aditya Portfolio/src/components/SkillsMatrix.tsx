import React, { useState } from 'react';
import { motion, LayoutGroup } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { skills } from '../data';
import { Skill } from '../types';

interface SkillsMatrixProps {
  showGridOverlay: boolean;
}

// Map iconName strings from data to actual Lucide component icons
const renderSkillIcon = (iconName: string) => {
  const IconComponent = (LucideIcons as any)[iconName];
  if (IconComponent) {
    return <IconComponent className="w-5 h-5 text-amber-500/80 group-hover:text-amber-400 transition-colors" />;
  }
  return <LucideIcons.Settings className="w-5 h-5 text-zinc-500" />;
};

export default function SkillsMatrix({ showGridOverlay }: SkillsMatrixProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'core' | 'design' | 'technical' | 'workflow'>('all');

  const categories = [
    { label: 'ALL CRITERIA', value: 'all' },
    { label: 'TYPESET & LAYOUT (CORE)', value: 'core' },
    { label: 'VISUAL & DESIGN', value: 'design' },
    { label: 'TECHNICAL EXCELLENCE', value: 'technical' },
    { label: 'PUBLISHING WORKFLOW', value: 'workflow' },
  ];

  const filteredSkills = skills.filter((skill) => {
    if (activeFilter === 'all') return true;
    return skill.category === activeFilter;
  });

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 bg-zinc-950 border-t border-zinc-900"
      aria-label="Interactive skills matrix"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-500 mb-2">
            <span>[ SECTION 03 ]</span>
            <span className="text-zinc-600">/</span>
            <span>CAPABILITIES PROFILE</span>
          </div>
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-white tracking-tight">
            CORE SKILLS MATRIX
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl font-sans text-sm md:text-base leading-relaxed">
            A comprehensive overview of typesettings, geometric layout planning, document architecture, and imaging workflow proficiency, built to meet extreme print publication guidelines.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2 md:gap-3 mb-12 border-b border-zinc-900 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value as any)}
              className={`px-4 py-2 font-mono text-[10px] md:text-xs tracking-widest border transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-white rounded ${
                activeFilter === cat.value
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento/Grid Layout display */}
        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative p-6 bg-zinc-900/20 hover:bg-zinc-900/60 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 rounded-lg flex flex-col justify-between"
              >
                {/* Visual alignment grid specs for composition theme */}
                {showGridOverlay && (
                  <div className="absolute top-2 right-2 font-mono text-[8px] text-amber-500/60">
                    ALIGN: W:{skill.percentage}%
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="p-2 bg-zinc-950 border border-zinc-850 rounded group-hover:border-zinc-700 transition-colors shadow-inner">
                      {renderSkillIcon(skill.iconName)}
                    </span>
                    <span className="font-mono text-xs text-amber-500 font-bold bg-amber-500/5 px-2 py-0.5 border border-amber-500/10 rounded">
                      {skill.percentage}%
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-base text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight">
                    {skill.name}
                  </h3>
                  
                  <span className="font-mono text-[9px] text-zinc-500 tracking-wider uppercase mt-1 block">
                    [ Category : {skill.category} ]
                  </span>
                </div>

                <div className="mt-6">
                  {/* Styled Slider Bar */}
                  <div className="w-full h-1.5 bg-zinc-950 border border-zinc-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </LayoutGroup>

        {/* Accessibility & Standard Callout */}
        <div className="mt-16 p-6 rounded-lg border border-zinc-900 bg-zinc-950 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <LucideIcons.ShieldAlert className="w-6 h-6 text-amber-500/80 shrink-0" />
            <p className="font-sans text-xs text-zinc-400 leading-relaxed max-w-xl">
              <strong>Pre-flight Certification Verified:</strong> Aditya adheres fully to standard publication profiles, ensuring CMYK alignment offsets, proper margin bleeding, technical PDF/X exporting standards, and fully readable book schemas.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] text-zinc-500 border border-zinc-800 px-3 py-1 bg-zinc-900/30">
            COMPLIANT ISO 12647
          </span>
        </div>

      </div>
    </section>
  );
}
