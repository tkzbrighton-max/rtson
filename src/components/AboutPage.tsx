import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowLeft,
  Play, 
  Pause,
  MapPin,
  Sparkles, 
  ShieldCheck, 
  Flame, 
  Wand2, 
  Compass, 
  Layers, 
  Printer, 
  Clock,
  Menu,
  Globe,
  Briefcase,
  Laptop,
  CheckCircle2
} from 'lucide-react';
import { sound } from '../lib/soundFx';
import { StudioVideoModal } from './StudioVideoModal';

// High-resolution photographic landscape assets (Clean, zero baked-in text)
import africaSavannahImg from '../assets/images/africa_savannah_hero_1796213894083.jpg';
import victoriaFallsImg from '../assets/images/victoria_falls_hero_1796213917089.jpg';
import kilimanjaroSunsetImg from '../assets/images/kilimanjaro_sunset_hero_1796213957374.jpg';
import namibDunesImg from '../assets/images/namib_dunes_hero_1796213972933.jpg';
import prepressDominanceImg from '../assets/images/prepress_dominance_cmyk_1793786947690.jpg';
import brightonFounderImg from '../assets/images/brighton_founder_laptop_1790843148910.jpg';

interface AboutPageProps {
  onNavigate: (page: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order') => void;
}

interface DocumentarySlide {
  id: string;
  label: string;
  kicker: string;
  giantTitle: string;
  territory: string;
  image: string;
  tagline: string;
  location: string;
  serviceScope: string;
  quote: string;
  accentColor: string;
}

// 5 Arenas where R'tson Creations Digital Talent Empowers Clients & Solves Problems
const DOCUMENTARY_SLIDES: DocumentarySlide[] = [
  {
    id: 'enterprise',
    label: 'ENTERPRISE',
    kicker: 'WHERE DIGITAL TALENT DRIVES SCALE',
    giantTitle: 'ENTERPRISE',
    territory: 'CORPORATE & TECH ECOSYSTEMS',
    image: africaSavannahImg,
    tagline: 'Empowering startups, financial institutions, and global corporations with architectural visual identities, pitch decks, and investor-ready digital assets.',
    location: 'Startups • Tech Hubs • Global Finance',
    serviceScope: 'Corporate Branding • SaaS & Web Apps',
    quote: 'Architectural brand clarity that turns complex technology into market authority.',
    accentColor: '#ff6b00'
  },
  {
    id: 'ministries',
    label: 'MINISTRIES',
    kicker: 'DIVINE CRAFTSMANSHIP & VISUAL EXCELLENCE',
    giantTitle: 'MINISTRIES',
    territory: 'CHURCH CONFERENCES & GOSPEL SUMMITS',
    image: victoriaFallsImg,
    tagline: 'Elevating faith-based gatherings, Sunday services, worship conferences, and international conventions with sculpted 3D gold typography and spiritual grandeur.',
    location: 'Faith Communities • Global Crusades',
    serviceScope: '3D Event Posters • Church Media Packs',
    quote: 'Visual reverent excellence that commands attention and fills auditoriums.',
    accentColor: '#ff8800'
  },
  {
    id: 'commerce',
    label: 'COMMERCE',
    kicker: 'FOGRA39 COMMERCIAL OFFSET STANDARD',
    giantTitle: 'COMMERCE',
    territory: 'RETAIL, FMCG & INDUSTRIAL PACKAGING',
    image: kilimanjaroSunsetImg,
    tagline: 'Zero-defect FMCG product packaging, 300 DPI CMYK offset print separations, retail merchandise, and commercial labels built for mass press runs.',
    location: 'Retail Chains • Manufacturing • Print Houses',
    serviceScope: 'FMCG Packaging • Offset Pre-Press',
    quote: 'Zero costly reprints. 100% true-to-life physical ink reproduction.',
    accentColor: '#ffa500'
  },
  {
    id: 'events',
    label: 'EVENTS',
    kicker: 'HIGH-IMPACT VIRAL CAMPAIGNS',
    giantTitle: 'EVENTS',
    territory: 'FESTIVALS, SUMMITS & CONCERTS',
    image: namibDunesImg,
    tagline: 'Commanding billboard displays and viral social media campaigns for stadium concerts, executive summits, album launches, and cultural festivals.',
    location: 'Stadium Arenas • Urban Billboards • Digital Feeds',
    serviceScope: 'Stadium Banners • Viral Promotions',
    quote: 'From physical streets to digital screens—visual campaigns that stop the scroll.',
    accentColor: '#ff5500'
  },
  {
    id: 'creators',
    label: 'CREATORS',
    kicker: 'AFTERSHOOT AI & STUDIO ART DIRECTION',
    giantTitle: 'CREATORS',
    territory: 'PUBLIC LEADERS & DIGITAL CREATORS',
    image: prepressDominanceImg,
    tagline: 'Micro-pore portrait frequency separation, executive headshots, and AI-powered color grading tailored for founders, creators, and public leaders worldwide.',
    location: 'Creator Studios • Executive Boards • Remote Brands',
    serviceScope: 'High-End Retouch • Visual Direction',
    quote: 'Pore-level fidelity and studio lighting mastery for modern leaders.',
    accentColor: '#ff6b00'
  }
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  const activeSlide = DOCUMENTARY_SLIDES[activeSlideIndex];
  const slideDurationMs = 7000;

  // Smooth automatic cycle with progress countdown bar
  useEffect(() => {
    if (!isAutoPlaying) {
      setProgress(0);
      return;
    }

    const intervalStep = 50;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveSlideIndex((current) => (current + 1) % DOCUMENTARY_SLIDES.length);
          return 0;
        }
        return prev + (intervalStep / slideDurationMs) * 100;
      });
    }, intervalStep);

    return () => clearInterval(interval);
  }, [isAutoPlaying, activeSlideIndex]);

  const handleNextSlide = () => {
    sound.playClick();
    setProgress(0);
    setActiveSlideIndex((prev) => (prev + 1) % DOCUMENTARY_SLIDES.length);
  };

  const handlePrevSlide = () => {
    sound.playClick();
    setProgress(0);
    setActiveSlideIndex((prev) => (prev - 1 + DOCUMENTARY_SLIDES.length) % DOCUMENTARY_SLIDES.length);
  };

  const handleSelectSlide = (idx: number) => {
    sound.playClick();
    setProgress(0);
    setActiveSlideIndex(idx);
  };

  // Calculate pin offset position in percentage (0% to 100%) along the track
  const pinPercentage = (activeSlideIndex / (DOCUMENTARY_SLIDES.length - 1)) * 100;

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-neutral-950 text-white">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC DIGITAL TALENT HERO                                          */}
      {/* Dynamic backgrounds with monumental sector titles and live sliding pin    */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[94vh] sm:min-h-screen flex flex-col justify-between p-4 sm:p-8 lg:p-12 overflow-hidden select-none">
        
        {/* Dynamic Background Images with Smooth Cross-Fade */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img 
                src={activeSlide.image} 
                alt={activeSlide.label} 
                className="w-full h-full object-cover object-center filter brightness-95 contrast-110" 
              />
              
              {/* Atmospheric Vignette & Contrast Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/60 pointer-events-none" />
              <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/25 to-black/85 pointer-events-none" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Top Documentary Navigation Header inside the frame */}
        <div className="relative z-20 flex items-center justify-between border-b border-white/15 pb-4 sm:pb-6 text-xs font-bold tracking-widest text-white/90">
          
          {/* Left: About Studio Navigation */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button 
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 hover:text-[#ff6b00] transition-colors cursor-pointer group"
            >
              <Menu className="w-5 h-5 text-white group-hover:text-[#ff6b00] transition-colors" />
              <span className="hidden sm:inline uppercase text-[11px] sm:text-xs">About Studio</span>
            </button>
            <span className="hidden md:inline text-white/40">•</span>
            <button 
              type="button"
              onClick={() => {
                sound.playClick();
                setIsVideoModalOpen(true);
              }}
              className="hidden md:inline hover:text-[#ff6b00] transition-colors cursor-pointer uppercase text-[11px]"
            >
              Studio Reel
            </button>
          </div>

          {/* Center: R'tson Studio Brand Badge */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-1.5 cursor-pointer group"
            title="R'tson Creations Studio"
          >
            <div className="flex items-center gap-1">
              <span className="bg-white text-black px-1.5 py-0.5 font-mono font-black text-xs sm:text-sm tracking-tight rounded-xs group-hover:bg-[#ff6b00] transition-colors">
                R
              </span>
              <span className="bg-white text-black px-1.5 py-0.5 font-mono font-black text-xs sm:text-sm tracking-tight rounded-xs group-hover:bg-[#ff6b00] transition-colors">
                T
              </span>
              <span className="bg-white text-black px-1.5 py-0.5 font-mono font-black text-xs sm:text-sm tracking-tight rounded-xs group-hover:bg-[#ff6b00] transition-colors">
                S
              </span>
            </div>
            <span className="text-white font-mono text-xs sm:text-sm tracking-wider font-light lowercase">
              studio
            </span>
          </div>

          {/* Right: Studio Social Links */}
          <div className="flex items-center gap-3 sm:gap-4 text-white/80 font-mono text-[11px]">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#ff6b00] transition-colors font-bold">FB</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#ff6b00] transition-colors font-bold">X</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#ff6b00] transition-colors font-bold">IG</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#ff6b00] transition-colors font-bold">YT</a>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* CENTERPIECE: HUGE MONUMENTAL SECTOR TITLE WITH WELL-EFFECTED DEPTH        */}
        {/* Dynamic sector name reflecting where digital talent solves problems       */}
        {/* ========================================================================= */}
        <div className="relative z-20 my-auto py-10 sm:py-16 md:py-20 text-center space-y-3 sm:space-y-4">
          
          {/* Eyebrow Kicker */}
          <motion.div
            key={`kicker-${activeSlide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs sm:text-sm md:text-base font-bold tracking-[0.25em] sm:tracking-[0.45em] uppercase text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
          >
            {activeSlide.kicker}
          </motion.div>

          {/* Monumental Headline: "ENTERPRISE", "MINISTRIES", "COMMERCE", "EVENTS", "CREATORS" */}
          <motion.h1
            key={`title-${activeSlide.id}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-black tracking-[0.08em] sm:tracking-[0.18em] text-white uppercase select-none leading-none break-words"
            style={{
              textShadow: '0 6px 18px rgba(0,0,0,0.9), 0 25px 60px rgba(0,0,0,0.95), 0 0 90px rgba(255,107,0,0.35)'
            }}
          >
            {activeSlide.giantTitle}
          </motion.h1>

          {/* Territory / Field of Impact Tag */}
          <motion.div
            key={`territory-${activeSlide.id}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/60 border border-white/25 text-white text-[11px] sm:text-xs font-mono tracking-widest uppercase backdrop-blur-md shadow-2xl"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#ff6b00]" />
            <span className="font-bold text-[#ff6b00]">{activeSlide.territory}</span>
            <span className="text-white/40">•</span>
            <span className="text-zinc-300 font-mono text-[10px] hidden sm:inline">{activeSlide.serviceScope}</span>
          </motion.div>

        </div>

        {/* ========================================================================= */}
        {/* BOTTOM CONTROLS & PIN TIMELINE BAR                                        */}
        {/* The pin moves smoothly along the interactive bar as the sector changes    */}
        {/* ========================================================================= */}
        <div className="relative z-20 flex flex-col space-y-4 border-t border-white/15 pt-4 sm:pt-6">
          
          {/* Upper row: Narrative Quote + Reel Button + Playback Control */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Left (5 cols): Impact & Problem-Solving Tagline */}
            <div className="md:col-span-5 space-y-1 text-left">
              <p className="text-xs sm:text-[13px] text-zinc-300 font-medium leading-relaxed max-w-md drop-shadow-md">
                {activeSlide.tagline}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono text-[#ff8800]">
                <span>{activeSlide.location}</span>
                <span>•</span>
                <span>{activeSlide.serviceScope}</span>
              </div>
            </div>

            {/* Center (3 cols): Bordered "STUDIO SHOWCASE" CTA Button */}
            <div className="md:col-span-3 flex items-center justify-start md:justify-center">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setIsVideoModalOpen(true);
                }}
                className="w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-none border border-white/80 hover:border-[#ff6b00] hover:bg-[#ff6b00] hover:text-black text-white font-mono font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer shadow-xl backdrop-blur-xs flex items-center justify-center gap-2 group min-h-[44px]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Studio Reel</span>
              </button>
            </div>

            {/* Right (4 cols): Auto-Play / Pause Toggle & Direct Arrow Navigation */}
            <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-3 text-xs font-mono font-bold">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setIsAutoPlaying(!isAutoPlaying);
                }}
                className={`px-3 py-1.5 rounded-full border text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isAutoPlaying 
                    ? 'bg-black/40 border-white/20 text-zinc-300 hover:text-white' 
                    : 'bg-[#ff6b00] border-[#ff6b00] text-black font-black'
                }`}
                title={isAutoPlaying ? 'Pause automatic slideshow' : 'Play automatic slideshow'}
              >
                {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                <span>{isAutoPlaying ? 'Auto-Cycle' : 'Paused'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button 
                  type="button"
                  onClick={handlePrevSlide}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#ff6b00] transition-colors cursor-pointer"
                  title="Previous Digital Sector"
                  aria-label="Previous sector"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button 
                  type="button"
                  onClick={handleNextSlide}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-[#ff6b00] transition-colors cursor-pointer"
                  title="Next Digital Sector"
                  aria-label="Next sector"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* ===================================================================== */}
          {/* THE PIN TIMELINE BAR: The pin actively slides as sectors change       */}
          {/* ===================================================================== */}
          <div className="relative w-full pt-6 pb-2">
            
            {/* Background Rail Track */}
            <div className="relative w-full h-1.5 bg-white/20 rounded-full overflow-visible">
              
              {/* Subtle Auto-cycle Progress Glow along the track */}
              <div 
                className="absolute top-0 left-0 h-full bg-[#ff6b00] rounded-full transition-all duration-75 ease-linear opacity-70"
                style={{ 
                  width: `${(activeSlideIndex / (DOCUMENTARY_SLIDES.length - 1)) * 100}%` 
                }}
              />

              {/* THE ANIMATED PIN: Smoothly transitions along the rail */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
                animate={{ left: `${pinPercentage}%` }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
              >
                {/* Floating Location Pin Marker */}
                <div className="relative flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-[#ff6b00] text-black shadow-[0_0_20px_#ff6b00] flex items-center justify-center border-2 border-white">
                    <MapPin className="w-4 h-4 fill-black stroke-black" />
                  </div>
                  {/* Pulsating Radar Ping */}
                  <div className="absolute -inset-1.5 rounded-full bg-[#ff6b00] animate-ping opacity-75" />
                </div>

                {/* Floating Active Label Tooltip attached to Pin */}
                <div className="absolute -top-7 whitespace-nowrap px-2 py-0.5 rounded bg-black/90 border border-[#ff6b00] text-[9.5px] font-mono font-bold text-[#ff6b00] tracking-wider uppercase shadow-xl">
                  📍 {activeSlide.label}
                </div>
              </motion.div>

              {/* Milestone Stop Nodes along the Track */}
              {DOCUMENTARY_SLIDES.map((slide, idx) => {
                const nodePercent = (idx / (DOCUMENTARY_SLIDES.length - 1)) * 100;
                const isSelected = idx === activeSlideIndex;
                return (
                  <button
                    key={`node-${slide.id}`}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 group cursor-pointer p-2"
                    style={{ left: `${nodePercent}%` }}
                    title={`Switch to ${slide.label}`}
                  >
                    <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                      isSelected 
                        ? 'bg-[#ff6b00] border-white scale-125' 
                        : 'bg-black border-white/60 group-hover:border-[#ff6b00] group-hover:scale-110'
                    }`} />
                  </button>
                );
              })}

            </div>

            {/* Labels beneath the track corresponding to each pin stop */}
            <div className="relative w-full flex items-center justify-between pt-4 overflow-x-auto scrollbar-none">
              {DOCUMENTARY_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlideIndex;
                return (
                  <button
                    key={`label-${slide.id}`}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    className={`text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer text-center px-1 min-h-[32px] flex flex-col items-center justify-center ${
                      isSelected
                        ? 'text-[#ff6b00] font-black scale-105'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>{slide.label}</span>
                    <span className="text-[9px] font-normal text-zinc-500 hidden md:block">
                      {slide.location.split('•')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. WHERE DIGITAL TALENT SOLVES PROBLEMS & DRIVES GROWTH                   */}
      {/* Editorial layout detailing origin, design philosophy, tools & standards    */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
        
        {/* Chapter 01: Where Digital Talent Creates Value */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <div className="lg:col-span-5 space-y-5 text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
              Digital Studio Chapter 01
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Where Digital Talent <br />
              Solves Real Problems.
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed font-normal">
              Brighton founded R'tson Creations on a single principle: that high-end digital design and pre-press precision should be a driving catalyst for growing businesses, international ministries, and modern organizations.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed font-normal">
              By replacing generic templates with custom mathematical 3D gold extrusion, strict pre-press color separations, and strategic art direction, our digital studio serves corporate tech ventures, church conferences, retail FMCG brands, and global creators across Africa, the UK, and the USA.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('order')}
                className="px-6 py-3 rounded-full bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-[#ff6b00]/30 transition-all hover:scale-105 active:scale-95 cursor-pointer min-h-[44px]"
              >
                <span>Commission A Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Explore Services &amp; Rates</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#161a22] aspect-[16/10] relative group">
              <img 
                src={brightonFounderImg} 
                alt="Brighton Creative Director" 
                className="w-full h-full object-cover grayscale contrast-115 group-hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-left">
                <div>
                  <h3 className="text-lg font-black text-white">Brighton (Takudzwa)</h3>
                  <p className="text-xs text-zinc-300 font-mono">Creative Lead &amp; Pre-Press Director &bull; R'tson Creations</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#ff6b00] text-black flex items-center justify-center font-black text-xs shadow-md">
                  RC
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* Chapter 02: Core Pillars of Digital Craft */}
        <section className="space-y-10 text-left">
          
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                Digital Studio Chapter 02
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                The Pillars of High-Impact Digital Craft
              </h2>
            </div>
            <p className="text-xs text-zinc-400 font-mono max-w-xs">
              Calibrated for maximum emotional resonance, brand credibility, and commercial conversion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="rounded-3xl bg-[#141820] border border-white/10 p-6 space-y-4 shadow-xl text-left hover:border-white/20 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">Volumetric 3D Brand Assets</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                Every title and logo is sculpted with custom volumetric bevels, metallic chrome/gold shaders, and realistic lighting that leaps off physical print boards and digital feeds.
              </p>
            </div>

            <div className="rounded-3xl bg-[#141820] border border-white/10 p-6 space-y-4 shadow-xl text-left hover:border-white/20 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <Wand2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">Frequency Separation Retouch</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                Guest minister portraits, executive headshots, and model imagery isolated with hair-strand precision, authentic skin pore retention, and directional studio rim lights.
              </p>
            </div>

            <div className="rounded-3xl bg-[#141820] border border-white/10 p-6 space-y-4 shadow-xl text-left hover:border-white/20 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-white">FOGRA39 Commercial Pre-Press</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                Calibrated against international press standards with full bleed margins, total ink limit compliance, and zero pixelation on billboard scaling.
              </p>
            </div>

          </div>

        </section>

        {/* Chapter 03: Direct Call to Action */}
        <section className="rounded-3xl bg-gradient-to-r from-[#141820] via-[#1a202c] to-[#141820] border border-white/15 p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff6b00]/10 rounded-full blur-3xl pointer-events-none" />
          
          <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
            Work With Our Atelier
          </span>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight max-w-2xl mx-auto">
            Ready to Put World-Class Digital Talent to Work?
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Whether preparing for an enterprise rebrand, a Sunday worship conference, retail packaging rollout, or digital campaign, Brighton and our atelier are ready to deliver.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('order')}
              className="px-8 py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-[#ff6b00]/30 transition-transform hover:scale-105 active:scale-95 cursor-pointer min-h-[44px]"
            >
              <span>Commission Custom Artwork</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('retouch')}
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors cursor-pointer min-h-[44px]"
            >
              <span>Explore AI Retouch Desk</span>
            </button>
          </div>
        </section>

      </div>

      {/* Video Modal for Studio Documentary Trailer */}
      {isVideoModalOpen && (
        <StudioVideoModal 
          isOpen={isVideoModalOpen} 
          onClose={() => setIsVideoModalOpen(false)} 
        />
      )}

    </div>
  );
};
