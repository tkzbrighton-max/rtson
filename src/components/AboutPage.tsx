import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Flame, 
  Wand2, 
  Compass, 
  Layers, 
  Printer, 
  Clock, 
  CheckCircle2,
  Users,
  Briefcase,
  Play,
  Award
} from 'lucide-react';
import { sound } from '../lib/soundFx';
import { StudioVideoModal } from './StudioVideoModal';

// Photographic landscape assets for the 5 capability arenas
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

// 5 Arenas where R'tson Creations Digital Talent Empowers Clients (Blueprint Page 5)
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

  const handleSelectSlide = (idx: number) => {
    sound.playClick();
    setProgress(0);
    setActiveSlideIndex(idx);
  };

  const pinPercentage = (activeSlideIndex / (DOCUMENTARY_SLIDES.length - 1)) * 100;

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-[#101722] text-white">
      
      {/* ========================================================================= */}
      {/* 04 | ABOUT STUDIO HERO BANNER (Blueprint Page 5)                          */}
      {/* Kicker: ABOUT R'TSON CREATIONS                                            */}
      {/* Headline: Creative thinking. Precise execution. Digital experiences...    */}
      {/* Right: Featured Visual / Project Image                                    */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-white/10 pt-10 sm:pt-16 pb-14 sm:pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column (7 cols): Typography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                <span>ABOUT R'TSON CREATIONS</span>
              </div>

              {/* Main Headline from Blueprint Page 5 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.08]">
                Creative thinking. Precise execution. Digital experiences that work.
              </h1>

              <p className="text-sm sm:text-base text-[#657181] leading-relaxed max-w-xl font-normal">
                Founded by Brighton and directed with uncompromising pre-press rigor, R'tson Creations transforms complex briefs into high-converting visual assets, sculpted 3D church event posters, and responsive web platforms.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('order')}
                  className="px-6 sm:px-8 py-3.5 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-[#ff6b00]/20 cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <span className="text-black font-black text-[10px]">■</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="px-6 py-3.5 rounded bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>VIEW CATALOGUE</span>
                  <ArrowRight className="w-4 h-4 text-[#ff6b00]" />
                </button>
              </div>

            </div>

            {/* Right Column (5 cols): FEATURED VISUAL / PROJECT IMAGE */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[440px] rounded-2xl overflow-hidden border border-white/15 bg-[#151e2c] shadow-2xl group">
                <div className="px-4 py-2.5 bg-[#101722]/90 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#657181]">
                  <span className="text-white font-bold tracking-wider uppercase text-[10px]">
                    STUDIO ATELIER
                  </span>
                  <span className="text-[#ff6b00] font-bold">HARARE &bull; WORLDWIDE</span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                  <img 
                    src={brightonFounderImg} 
                    alt="Brighton Creative Director at Studio Workstation" 
                    className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722] via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#101722]/90 border border-white/15 backdrop-blur-md">
                    <div className="text-[10px] font-mono text-[#ff6b00] uppercase font-bold">
                      Brighton (Takudzwa)
                    </div>
                    <div className="text-sm font-black text-white">
                      Creative Lead &amp; Technical Director
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3 SUMMARY CARDS (Blueprint Page 5)                                        */}
      {/* 1. Who we are: Concise intro to studio & creative/tech capabilities        */}
      {/* 2. Who we serve: Businesses, ministries, events, creators, organisations  */}
      {/* 3. What sets us apart: Craft, communication, thoughtful design, production */}
      {/* ========================================================================= */}
      <section className="relative w-full py-14 sm:py-16 border-b border-white/10 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Card 1: Who We Are */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                Who We Are
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                A specialized graphic design and software studio combining world-class 3D typography with strict European FOGRA39 commercial offset print standards. Directed by Brighton in Harare, serving clients worldwide.
              </p>
            </div>

            {/* Card 2: Who We Serve */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                Who We Serve
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                Businesses, church ministries, executive summits, retail manufacturers, and digital creators across Southern Africa, the UK, and the USA seeking visual credibility and measurable engagement.
              </p>
            </div>

            {/* Card 3: What Sets Us Apart */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                What Sets Us Apart
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                Uncompromising craft, direct WhatsApp communication, thoughtful design systems, and total production awareness that eliminates costly printing errors before plates ever touch press.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CAPABILITY AREAS: 5 ARENAS WITH DYNAMIC BACKGROUNDS & SLIDING PIN RAIL     */}
      {/* Enterprise, Ministries, Commerce, Events, and Creators                    */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-white/10 bg-[#151e2c] py-16 sm:py-20 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10 text-left">
          
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
              CAPABILITY ARENAS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Where Our Digital Talent Delivers Impact
            </h2>
            <p className="text-xs sm:text-sm text-[#657181] max-w-xl">
              Explore the five sectors where our visual systems, pre-press standards, and digital platforms empower leaders.
            </p>
          </div>

          {/* Interactive Slide Viewer Container */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black min-h-[440px] sm:min-h-[500px] flex flex-col justify-between p-6 sm:p-10 shadow-2xl">
            
            {/* Dynamic Background Image */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img 
                    src={activeSlide.image} 
                    alt={activeSlide.label} 
                    className="w-full h-full object-cover filter brightness-75 contrast-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/60 pointer-events-none" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Top Info */}
            <div className="relative z-10 flex items-center justify-between text-xs font-mono">
              <span className="px-3 py-1 rounded bg-[#ff6b00] text-black font-black uppercase tracking-wider text-[11px]">
                {activeSlide.label} ARENA
              </span>
              <span className="text-white/80 font-bold hidden sm:inline">
                {activeSlide.location}
              </span>
            </div>

            {/* Slide Center Content */}
            <div className="relative z-10 space-y-4 max-w-2xl py-6">
              <div className="text-xs font-mono text-[#ff6b00] uppercase font-bold tracking-widest">
                {activeSlide.kicker}
              </div>
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none drop-shadow-md">
                {activeSlide.giantTitle}
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium">
                {activeSlide.tagline}
              </p>
              <div className="p-3 rounded-lg bg-black/50 border border-white/10 text-xs italic text-[#ff6b00] backdrop-blur-xs">
                "{activeSlide.quote}"
              </div>
            </div>

            {/* Slide Bottom Sliding Location Pin Rail */}
            <div className="relative z-10 w-full pt-6 border-t border-white/15 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>SECTOR EXPLORATION RAIL</span>
                <span className="text-[#ff6b00] font-bold">0{activeSlideIndex + 1} / 05</span>
              </div>

              {/* Rail Track with Animated Pin */}
              <div className="relative w-full h-1.5 rounded-full bg-white/20">
                <motion.div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#ff6b00] border-2 border-white shadow-lg cursor-pointer"
                  style={{ left: `calc(${pinPercentage}% - 8px)` }}
                  animate={{ left: `calc(${pinPercentage}% - 8px)` }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              </div>

              {/* 5 Sector Switcher Buttons */}
              <div className="grid grid-cols-5 gap-2 pt-2">
                {DOCUMENTARY_SLIDES.map((slide, idx) => {
                  const isSelected = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => handleSelectSlide(idx)}
                      className={`py-2 px-1 rounded text-center transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-[#ff6b00] text-black font-black shadow-md' 
                          : 'bg-black/40 text-zinc-400 hover:text-white hover:bg-black/60 border border-white/10'
                      }`}
                    >
                      <div className="text-[10px] sm:text-xs font-mono uppercase font-bold truncate">
                        {slide.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* OUR PROCESS (Blueprint Page 5)                                            */}
      {/* Discover → Concept → Create → Refine → Deliver                            */}
      {/* Use a simple timeline rather than long blocks of text                     */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-24 border-b border-white/10 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12 text-left">
          
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
              STUDIO METHODOLOGY
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Our 5-Stage Production Timeline
            </h2>
            <p className="text-xs sm:text-sm text-[#657181]">
              A structured creative progression designed to align expectations, eliminate delays, and deliver press-ready perfection.
            </p>
          </div>

          {/* 5-Step Timeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Step 1: Discover */}
            <div className="rounded-xl bg-[#151e2c] border border-white/10 p-5 space-y-3 text-left">
              <span className="text-xl font-mono font-black text-[#ff6b00]">01</span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Discover
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Clarify target audience, physical print medium, color profile, and core messaging requirements.
              </p>
            </div>

            {/* Step 2: Concept */}
            <div className="rounded-xl bg-[#151e2c] border border-white/10 p-5 space-y-3 text-left">
              <span className="text-xl font-mono font-black text-[#ff6b00]">02</span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Concept
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Sculpt custom 3D typography, directional studio lighting layouts, and composition hierarchy.
              </p>
            </div>

            {/* Step 3: Create */}
            <div className="rounded-xl bg-[#151e2c] border border-white/10 p-5 space-y-3 text-left">
              <span className="text-xl font-mono font-black text-[#ff6b00]">03</span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Create
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                High-resolution artwork assembly with frequency-separated portraits, shaders, and bleed margins.
              </p>
            </div>

            {/* Step 4: Refine */}
            <div className="rounded-xl bg-[#151e2c] border border-white/10 p-5 space-y-3 text-left">
              <span className="text-xl font-mono font-black text-[#ff6b00]">04</span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Refine
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Live client proofing portal with pixel-level feedback, rapid adjustments, and WhatsApp review.
              </p>
            </div>

            {/* Step 5: Deliver */}
            <div className="rounded-xl bg-[#151e2c] border border-white/10 p-5 space-y-3 text-left">
              <span className="text-xl font-mono font-black text-[#ff6b00]">05</span>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Deliver
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Commercial 300 DPI CMYK offset files, master vector assets, and optimized web packages.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ABOUT FINAL CALL TO ACTION                                                */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 bg-[#151e2c]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#101722] border border-white/15 p-8 sm:p-12 text-left flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                PARTNER WITH OUR ATELIER
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Ready to elevate your project with world-class digital craft?
              </h2>
              <p className="text-xs sm:text-sm text-[#657181]">
                Connect directly with Brighton and our studio desk to discuss your upcoming event, brand identity, or web development project.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('order')}
                className="px-6 sm:px-8 py-3.5 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#ff6b00]/25 cursor-pointer hover:scale-[1.02] active:scale-95"
              >
                <span>START A PROJECT</span>
                <span className="text-black font-black text-[10px]">■</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onNavigate('contact');
                }}
                className="px-6 sm:px-8 py-3.5 rounded bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>CONTACT US</span>
                <ArrowRight className="w-4 h-4 text-[#ff6b00]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal for Studio Documentary */}
      {isVideoModalOpen && (
        <StudioVideoModal 
          isOpen={isVideoModalOpen} 
          onClose={() => setIsVideoModalOpen(false)} 
        />
      )}

    </div>
  );
};
