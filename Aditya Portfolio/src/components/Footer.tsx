import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Instagram, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const [stampTime, setStampTime] = useState('');

  useEffect(() => {
    const handleTimeChange = () => {
      const now = new Date();
      setStampTime(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) + ' IST');
    };

    handleTimeChange();
    const interval = setInterval(handleTimeChange, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer
      className="bg-zinc-950 border-t border-zinc-900 py-12 px-6 relative overflow-hidden"
      aria-label="Footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left branding */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-sans font-extrabold tracking-widest text-lg text-white">
            {personalInfo.name.toUpperCase()}
          </span>
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-1">
            © {new Date().getFullYear()} ADITYA DHIMAN • ALL SPECIFICATIONS RESERVED
          </span>
          <span className="font-mono text-[9px] text-zinc-650 mt-1 uppercase">
            Designed with absolute baseline layout geometry
          </span>
        </div>

        {/* Dynamic IST clock indicators */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span>DEHRADUN LAB TIME : {stampTime}</span>
          </div>
        </div>

        {/* Right side social links & Scroll to Top */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex space-x-4">
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-2 bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
              aria-label="Visit Aditya Dhiman's LinkedIn profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-2 bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
              aria-label="Visit Aditya Dhiman's GitHub source code sheets"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors p-2 bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 rounded focus:outline-none focus:ring-1 focus:ring-amber-500"
              aria-label="View photography on Aditya's Instagram stream"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 font-mono text-[9px] tracking-widest text-zinc-400 hover:text-white bg-zinc-900/20 hover:bg-zinc-900/60 border border-zinc-900 hover:border-zinc-800 p-2 px-3 rounded transition-all focus:outline-none focus:ring-1 focus:ring-amber-500"
            aria-label="Scroll back to top of the portfolios"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
