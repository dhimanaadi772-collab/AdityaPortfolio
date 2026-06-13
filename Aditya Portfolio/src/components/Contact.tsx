import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, History, Check, AlertCircle, Trash2 } from 'lucide-react';
import { personalInfo } from '../data';
import { ContactMessage } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  // Sync transmitted message log with localStorage
  useEffect(() => {
    const backup = localStorage.getItem('aditya_inquiries');
    if (backup) {
      try {
        setMessages(JSON.parse(backup));
      } catch (err) {
        console.error('Failed to parse logs:', err);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setErrorMessage('');

    // Accessiblity validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setFormStatus('error');
      setErrorMessage('Please fill in all layout fields to submit specification.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus('error');
      setErrorMessage('Please declare a valid transmission email.');
      return;
    }

    // Simulate sending message across network
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }) + ' ' + new Date().toLocaleDateString()
      };

      const updatedHistory = [newMessage, ...messages];
      setMessages(updatedHistory);
      localStorage.setItem('aditya_inquiries', JSON.stringify(updatedHistory));

      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormStatus('success');

      // Clear successful banner after 5s
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1200);
  };

  const deleteLogs = () => {
    setMessages([]);
    localStorage.removeItem('aditya_inquiries');
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 bg-zinc-950 border-t border-zinc-900"
      aria-label="Inquire and contact section"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-amber-500 mb-2">
            <span>[ SECTION 06 ]</span>
            <span className="text-zinc-600">/</span>
            <span>TRANSMISSION HUB</span>
          </div>
          <h2 className="font-sans font-extrabold text-4xl md:text-5xl text-white tracking-tight">
            SECURE AN INQUIRY
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl font-sans text-sm md:text-base leading-relaxed">
            Interested in booking a custom publishing design project or fine art photoshoot? Drop Aditya a direct line below. Messages are registered in live local memory.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Contact Info Cards (Col: 5) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-mono text-xs tracking-widest text-zinc-500 uppercase mb-4">
              [ OFFICIAL COMMS CHANNELS ]
            </h3>

            {/* Email Card */}
            <a
              href={personalInfo.socials.emailLink}
              className="group block p-6 rounded-lg bg-zinc-900/20 hover:bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition-all focus:outline-none focus:ring-1 focus:ring-white"
              aria-label={`Send direct email to ${personalInfo.email}`}
            >
              <div className="flex items-start gap-4">
                <span className="p-3 bg-zinc-950 border border-zinc-850 rounded group-hover:border-zinc-700 transition-colors">
                  <Mail className="w-5 h-5 text-amber-500/80" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase">DIRECT MAIL</span>
                  <span className="font-sans font-bold text-sm text-white mt-1 group-hover:text-amber-400 transition-colors">
                    {personalInfo.email}
                  </span>
                  <span className="font-sans text-[11px] text-zinc-500 mt-0.5">Expect response within 24 operational hours.</span>
                </div>
              </div>
            </a>

            {/* Phone Card */}
            <a
              href={personalInfo.socials.phoneLink}
              className="group block p-6 rounded-lg bg-zinc-900/20 hover:bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition-all focus:outline-none focus:ring-1 focus:ring-white"
              aria-label={`Call Aditya at mobile number ${personalInfo.phone}`}
            >
              <div className="flex items-start gap-4">
                <span className="p-3 bg-zinc-950 border border-zinc-850 rounded group-hover:border-zinc-700 transition-colors">
                  <Phone className="w-5 h-5 text-amber-500/80" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-zinc-500 uppercase">COMMUNICATION WIRE</span>
                  <span className="font-sans font-bold text-sm text-white mt-1 group-hover:text-amber-400 transition-colors">
                    +91 {personalInfo.phone}
                  </span>
                  <span className="font-sans text-[11px] text-zinc-500 mt-0.5">Active Mon-Sat, 09:00 - 18:00 IST.</span>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="p-6 rounded-lg bg-zinc-900/20 border border-zinc-900 flex items-start gap-4 hover:border-zinc-850 transition-colors">
              <span className="p-3 bg-zinc-950 border border-zinc-855 rounded">
                <MapPin className="w-5 h-5 text-amber-500/80" />
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-[9px] text-zinc-500 uppercase">CREATIVE OFFICE</span>
                <span className="font-sans font-bold text-sm text-white mt-1">
                  {personalInfo.location}
                </span>
                <span className="font-sans text-[11px] text-zinc-500 mt-0.5">Dehradun, Uttarakhand, India.</span>
              </div>
            </div>
          </div>

          {/* Interactive Form Card (Col: 7) */}
          <div className="lg:col-span-7 bg-zinc-900/10 border border-zinc-900 hover:border-zinc-850 transition-all p-6 md:p-8 rounded-xl">
            <h3 className="font-mono text-xs tracking-widest text-zinc-500 uppercase mb-8 border-b border-zinc-900 pb-3">
              [ TRANSMIT SPECIFICATION FIELD ]
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
              
              {/* Form Status Messages */}
              <AnimatePresence mode="wait">
                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded flex items-center gap-3 text-emerald-400 font-sans text-xs"
                    role="alert"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Inquiry transmitted successfully! Core layout specs written to local history logs.</span>
                  </motion.div>
                )}

                {formStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-rose-500/10 border border-rose-500/20 rounded flex items-center gap-3 text-rose-400 font-sans text-xs"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Input Group Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="name" className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">
                    YOUR NAME *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-900 text-sm text-white rounded focus:outline-none focus:border-amber-500/80 transition-colors font-sans"
                    placeholder="e.g. Rahul Sharma"
                    required
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="email" className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">
                    YOUR EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-900 text-sm text-white rounded focus:outline-none focus:border-amber-500/80 transition-colors font-sans"
                    placeholder="e.g. rahul@domain.com"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="subject" className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">
                  PROJECT CATEGORY / SUBJECT *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-900 text-sm text-white rounded focus:outline-none focus:border-amber-500/80 transition-colors font-sans"
                  placeholder="e.g. Book Layout Redesign / Photography Booking"
                  required
                />
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="message" className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider font-semibold">
                  BRIEF DESCRIPTION / MEMORANDUM *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-900 text-sm text-white rounded focus:outline-none focus:border-amber-500/80 transition-colors font-sans leading-relaxed resize-none"
                  placeholder="Briefly detail margins size, mathematical scope, or photography locations preference..."
                  required
                />
              </div>

              {/* Submission trigger Button */}
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs tracking-widest font-bold uppercase transition-all flex items-center justify-center gap-2 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {formStatus === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>DEPOSITING DOCUMENT...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SEND SPECIFICATIONS</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Local Logs History Drawer (Shows submitted messages in local storage) */}
        {messages.length > 0 && (
          <div className="mt-16 border-t border-zinc-900 pt-12">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-zinc-400 hover:text-white transition-colors bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 px-3 py-1.5 rounded"
                aria-expanded={showHistory}
              >
                <History className="w-3.5 h-3.5" />
                <span>{showHistory ? 'HIDE' : 'SHOW'} INTERACTIVE LOGS HISTORY [{messages.length}]</span>
              </button>

              {showHistory && (
                <button
                  onClick={deleteLogs}
                  className="flex items-center gap-1 font-mono text-[9px] tracking-wider text-rose-500 hover:text-rose-400 transition-colors bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 px-2.5 py-1 rounded"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>WIPE ALL RECS</span>
                </button>
              )}
            </div>

            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden space-y-4"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="p-5 rounded-lg bg-zinc-900/10 border border-zinc-900 space-y-3"
                    >
                      <div className="flex justify-between flex-wrap gap-2 text-zinc-500">
                        <span className="font-mono text-[10px] uppercase font-bold text-amber-500/80">
                          ID: {msg.id}
                        </span>
                        <span className="font-mono text-[9px]">{msg.timestamp}</span>
                      </div>
                      <h4 className="font-sans font-bold text-sm text-white">
                        {msg.subject.toUpperCase()}
                      </h4>
                      <p className="font-sans text-xs text-zinc-400 leading-relaxed font-mono">
                        " {msg.message} "
                      </p>
                      <div className="flex items-center gap-1 mt-1 text-[10px] text-zinc-500 font-sans">
                        <span>Transmitted by:</span>
                        <strong className="text-zinc-300 font-medium">{msg.name}</strong>
                        <span>({msg.email})</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

      </div>
    </section>
  );
}
