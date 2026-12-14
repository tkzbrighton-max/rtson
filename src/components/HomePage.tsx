import React, { useState } from 'react';
import { 
  ArrowRight, 
  Layers, 
  Printer, 
  Palette, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Check,
  ChevronRight,
  Eye,
  MessageSquare,
  MessageCircle,
  Building2,
  FileText,
  Compass,
  ArrowUpRight
} from 'lucide-react';
import { sound } from '../lib/soundFx';
import { PortfolioItem } from '../types';

// High-fidelity local photographic assets matching Finovate style
import agencyTeamMeetingImg from '../assets/images/agency_team_meeting_1792749503417.jpg';
import agencyCreativeCollabImg from '../assets/images/agency_creative_collab_1792749505286.jpg';
import agencyDesignerFocusImg from '../assets/images/agency_designer_focus_1792749504192.jpg';
import brightonFounderImg from '../assets/images/brighton_founder_laptop_1790843148910.jpg';
import retouchExecutiveImg from '../assets/images/retouch_executive_portrait_1793783365483.jpg';
import realChurchFlyerImg from '../assets/images/real_church_flyer_1787906566871.jpg';
import prepressCmykImg from '../assets/images/prepress_dominance_cmyk_1793786947690.jpg';
import graphicDesignShowcaseImg from '../assets/images/graphic_design_showcase_1791468112170.jpg';
import retouchSpeakerImg from '../assets/images/retouch_speaker_portrait_1793783365797.jpg';

interface HomePageProps {
  onNavigate: (page: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order') => void;
  onNavigateToOrder?: (category?: string, title?: string, proposedAmount?: number) => void;
  onOpenAdmin?: () => void;
  customHeroImageUrl?: string;
  customCutoutUrl?: string;
  portfolioItems?: PortfolioItem[];
}

export const HomePage: React.FC<HomePageProps> = ({ 
  onNavigate, 
  onNavigateToOrder
}) => {
  // Active Hero Tab Switcher (Fold 1 Bottom Tabs)
  const [activeHeroTab, setActiveHeroTab] = useState<'prepress' | 'digital' | 'branding'>('prepress');

  const handleStartOrder = (category?: string, title?: string) => {
    sound.playClick();
    if (onNavigateToOrder) {
      onNavigateToOrder(category || 'church_flyer', title || 'General Studio Inquiry');
    } else {
      onNavigate('order');
    }
  };

  // Hero Tab Content Definitions
  const heroTabs = {
    prepress: {
      headline: 'Your Trusted Design & Technology Partner',
      subtitle: 'From sculpted 3D church event posters to European FOGRA39 commercial offset print clearances, we eliminate reprints and build undeniable authority.',
      tag: '3D PRINT & PRE-PRESS',
      category: 'church_flyer',
      slideNum: '01'
    },
    digital: {
      headline: 'Architectural Digital & Web Platforms',
      subtitle: 'Modern React web applications, high-converting corporate portals, and responsive brand experiences engineered for scale and speed.',
      tag: 'WEBSITES & WEB APPS',
      category: 'website_design',
      slideNum: '02'
    },
    branding: {
      headline: 'Unrivaled Visual Identity & Art Direction',
      subtitle: 'Master vector identities, corporate style guides, and directional studio portrait retouching calibrated for digital feeds and physical print.',
      tag: 'BRAND IDENTITY',
      category: 'branding',
      slideNum: '03'
    }
  };

  const currentHero = heroTabs[activeHeroTab];

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-white text-[#0f141c]">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO SECTION (Directly inspired by Finovate reference image)  */}
      {/* Wood-slat interior conference atmosphere + Headline + Dual Lime Buttons    */}
      {/* Right vertical progress rail + 3 Bottom Frosted Switcher Tabs             */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-hidden text-white">
        
        {/* Full-Bleed Photographic Background (Executive meeting / wood interior) */}
        <div className="absolute inset-0 z-0">
          <img 
            src={agencyTeamMeetingImg} 
            alt="Studio Design Team Meeting" 
            className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-105" 
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/75 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
        </div>

        {/* Top Space for Header Alignment */}
        <div className="relative z-10 w-full" />

        {/* Center Hero Content (Left 7 cols on desktop) */}
        <div className="relative z-10 max-w-[1240px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
          
          <div className="lg:col-span-8 space-y-6 text-left">
            
            {/* Main Headline with Thin Gold/Yellow Accent Line */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] max-w-2xl">
                {currentHero.headline}
              </h1>
              {/* Subtle accent rule from Finovate hero */}
              <div className="w-20 h-[2px] bg-[#d4f836]/80 rounded-full" />
            </div>

            {/* Editorial Subtitle */}
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal max-w-xl">
              {currentHero.subtitle}
            </p>

            {/* Signature Dual-Button: Chartreuse Pill + Adjacent Circular Arrow Button */}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleStartOrder(currentHero.category, 'Hero Consultation')}
                className="px-6 sm:px-8 py-3 rounded-full bg-[#d4f836] hover:bg-[#c2e928] text-black font-bold text-xs uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-[#d4f836]/25 cursor-pointer"
              >
                <span>Commission Project</span>
              </button>

              <button
                type="button"
                onClick={() => handleStartOrder(currentHero.category, 'Hero Consultation Arrow')}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#d4f836] hover:bg-[#c2e928] text-black flex items-center justify-center transition-transform hover:scale-110 active:scale-95 shadow-lg shadow-[#d4f836]/25 cursor-pointer shrink-0"
                title="Proceed to Order"
              >
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

          </div>

          {/* Right Rail: Vertical Slide/Carousel Indicator (Exact match to Finovate 01/02/03) */}
          <div className="hidden lg:flex lg:col-span-4 justify-end items-center">
            <div className="flex flex-col items-center gap-3 text-xs font-mono font-bold text-zinc-400 select-none">
              <span className={activeHeroTab === 'prepress' ? 'text-white' : 'text-zinc-500'}>01</span>
              
              {/* Vertical Track with Active Lime Bar */}
              <div className="w-1 h-20 rounded-full bg-white/20 relative overflow-hidden">
                <div 
                  className="w-full bg-[#d4f836] transition-all duration-500 rounded-full"
                  style={{
                    height: '33.33%',
                    transform: activeHeroTab === 'prepress' 
                      ? 'translateY(0%)' 
                      : activeHeroTab === 'digital' 
                      ? 'translateY(100%)' 
                      : 'translateY(200%)'
                  }}
                />
              </div>

              <span className={activeHeroTab === 'branding' ? 'text-white' : 'text-zinc-500'}>03</span>
            </div>
          </div>

        </div>

        {/* Bottom Hero Switcher: 3 Frosted Glass Horizontal Pills (Exact match to Finovate bottom tabs) */}
        <div className="relative z-10 max-w-[1240px] w-full mx-auto pt-4">
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Tab 1: 3D PRINT & PRE-PRESS */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveHeroTab('prepress');
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeHeroTab === 'prepress'
                  ? 'bg-white text-slate-900 shadow-xl font-black scale-102'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md font-medium'
              }`}
            >
              3D Print &amp; Pre-Press
            </button>

            {/* Tab 2: WEBSITES & WEB APPS */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveHeroTab('digital');
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeHeroTab === 'digital'
                  ? 'bg-white text-slate-900 shadow-xl font-black scale-102'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md font-medium'
              }`}
            >
              Websites &amp; Web Apps
            </button>

            {/* Tab 3: BRAND IDENTITY */}
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveHeroTab('branding');
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeHeroTab === 'branding'
                  ? 'bg-white text-slate-900 shadow-xl font-black scale-102'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md font-medium'
              }`}
            >
              Brand Identity
            </button>

          </div>
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. SECTION 2: 3-CARD SHOWCASE GRID (With the Iconic Cutout Center Card)   */}
      {/* Card 1: Off-White + Pill Tag + Arrow + Heading + Bottom Rounded Photo      */}
      {/* Card 2: Electric Chartreuse #d4f836 + Custom Geometric Cutout Photo + Tag  */}
      {/* Card 3: Off-White + Pill Tag + Arrow + Heading + Bottom Portrait Photo     */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* ------------------------------------------------------------------- */}
            {/* Card 1: WHO WE ARE (Clean Off-White Card)                           */}
            {/* ------------------------------------------------------------------- */}
            <div className="rounded-[28px] bg-[#f4f5f6] border border-black/5 p-6 sm:p-7 flex flex-col justify-between space-y-6 text-left shadow-xs hover:shadow-md transition-shadow">
              
              <div className="space-y-4">
                {/* Top Row: Pill Tag + Circular Arrow Button */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white text-[10px] font-bold text-slate-700 uppercase tracking-wider border border-black/5 shadow-xs">
                    Who We Are
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center transition-transform hover:scale-110 shadow-xs cursor-pointer"
                    title="About Atelier"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                  Leading Provider of 300 DPI Pre-Press &amp; Digital Solutions
                </h2>
              </div>

              {/* Bottom Rounded Photo Card */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 shadow-inner group cursor-pointer">
                <img 
                  src={agencyCreativeCollabImg} 
                  alt="Creative Design Consultation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

            </div>

            {/* ------------------------------------------------------------------- */}
            {/* Card 2: HERO SIGNATURE CENTER CARD (Electric Lime with Custom Cutout) */}
            {/* ------------------------------------------------------------------- */}
            <div className="rounded-[28px] bg-[#d4f836] text-black p-6 sm:p-7 flex flex-col justify-between space-y-6 text-left shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
              
              {/* Top Custom Masked Organic Geometric Cutout */}
              <div className="relative w-full aspect-[4/3] flex items-center justify-center">
                
                {/* SVG Mask Container rendering the exact 4-lobed asterisk cutout from Finovate! */}
                <svg className="w-full h-full max-h-[220px]" viewBox="0 0 240 200">
                  <defs>
                    <clipPath id="finovateGeometricCutout">
                      {/* Organic 4-lobed cross/star shape */}
                      <path d="
                        M 120 10 
                        C 125 45, 145 65, 180 50 
                        C 215 35, 230 70, 205 95 
                        C 180 120, 195 155, 160 175 
                        C 125 195, 115 155, 80 175 
                        C 45 195, 25 160, 50 135 
                        C 75 110, 25 90, 45 55 
                        C 65 20, 115 45, 120 10 Z
                      " />
                    </clipPath>
                  </defs>
                  
                  {/* Photo rendered inside the organic cutout shape */}
                  <image 
                    href={brightonFounderImg} 
                    x="0" 
                    y="0" 
                    width="240" 
                    height="200" 
                    preserveAspectRatio="xMidYMid slice" 
                    clipPath="url(#finovateGeometricCutout)"
                    className="filter contrast-105 brightness-95"
                  />
                </svg>

              </div>

              {/* Bottom Content: Recognition Tag + Bold Heading + Circular Arrow Button */}
              <div className="space-y-3">
                <span className="px-3 py-1 rounded-full bg-black/10 text-[10px] font-bold text-black uppercase tracking-wider inline-block">
                  Recognition
                </span>

                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl sm:text-2xl font-black text-black tracking-tight leading-snug">
                    R'tson Creations Certified for Zero-Defect FOGRA39 Commercial Print
                  </h2>

                  <button
                    type="button"
                    onClick={() => handleStartOrder('church_flyer', 'Center Lime Card Commission')}
                    className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-black flex items-center justify-center shrink-0 shadow-md hover:scale-110 transition-transform cursor-pointer"
                    title="Explore Clearance"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

            </div>

            {/* ------------------------------------------------------------------- */}
            {/* Card 3: STUDIO REPORT / SLA (Clean Off-White Card)                  */}
            {/* ------------------------------------------------------------------- */}
            <div className="rounded-[28px] bg-[#f4f5f6] border border-black/5 p-6 sm:p-7 flex flex-col justify-between space-y-6 text-left shadow-xs hover:shadow-md transition-shadow">
              
              <div className="space-y-4">
                {/* Top Row: Pill Tag + Circular Arrow Button */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white text-[10px] font-bold text-slate-700 uppercase tracking-wider border border-black/5 shadow-xs">
                    Studio SLA
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 text-slate-800 flex items-center justify-center transition-transform hover:scale-110 shadow-xs cursor-pointer"
                    title="View SLA"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                  100% Commercial Print Clearance &amp; Rapid 24-Hour Express Delivery
                </h2>
              </div>

              {/* Bottom Portrait Photo Card */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 shadow-inner group cursor-pointer">
                <img 
                  src={retouchExecutiveImg} 
                  alt="Executive Portrait Retouching" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION 3: SERVICES GRID (Exact Finovate Layout with Lime Badges)      */}
      {/* Off-white container + Centered Pill + Big Headline + 4 Portrait Cards     */}
      {/* Top-left Lime circular icon badge on each card                            */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f4f5f6] border-t border-black/5">
        <div className="max-w-[1240px] mx-auto space-y-12 text-center">
          
          {/* Centered Kicker Pill + Editorial Headline */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="inline-block">
              <span className="px-4 py-1.5 rounded-full bg-white text-xs font-bold text-slate-700 uppercase tracking-widest border border-slate-200/80 shadow-xs">
                Services
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              We Elevate Visionary Brands to Command Unrivaled Impact
            </h2>
          </div>

          {/* 4 Vertical Portrait Cards with Top-Left Lime Circular Icon Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            
            {/* Card 1: 3D Church & Gospel Event Flyers (Message Icon Badge) */}
            <div 
              onClick={() => handleStartOrder('church_flyer', '3D Church Poster Suite')}
              className="rounded-3xl bg-white border border-black/5 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 text-left cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
                <img 
                  src={realChurchFlyerImg} 
                  alt="3D Church & Gospel Flyers" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />

                {/* Top-Left Lime Circular Badge with Message Icon (Exact match to Finovate Card 1) */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#d4f836] text-black flex items-center justify-center font-bold shadow-md">
                  <MessageSquare className="w-4 h-4 fill-black text-black" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono text-[#d4f836] font-bold uppercase tracking-wider block">
                    Pre-Press Standard
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    3D Gospel &amp; Event Art
                  </h3>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between text-xs text-slate-600 font-semibold border-t border-slate-100">
                <span>Sculpted 3D Typography</span>
                <span className="text-slate-900 font-bold group-hover:text-black flex items-center gap-1">
                  Commission <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

            {/* Card 2: Commercial Pre-Press & Packaging (Clock Icon Badge) */}
            <div 
              onClick={() => handleStartOrder('brochure', 'Commercial Pre-Press Separation')}
              className="rounded-3xl bg-white border border-black/5 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 text-left cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
                <img 
                  src={prepressCmykImg} 
                  alt="Commercial Pre-Press & Offset Printing" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />

                {/* Top-Left Lime Circular Badge with Clock Icon (Exact match to Finovate Card 2) */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#d4f836] text-black flex items-center justify-center font-bold shadow-md">
                  <Clock className="w-4 h-4 stroke-[2.5]" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono text-[#d4f836] font-bold uppercase tracking-wider block">
                    Zero Reprint Defect
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    FOGRA39 CMYK Pre-Press
                  </h3>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between text-xs text-slate-600 font-semibold border-t border-slate-100">
                <span>Commercial Offset Plates</span>
                <span className="text-slate-900 font-bold group-hover:text-black flex items-center gap-1">
                  Commission <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

            {/* Card 3: Corporate Websites & Custom Web Apps (Building Icon Badge) */}
            <div 
              onClick={() => handleStartOrder('website_design', 'Corporate Web Platform')}
              className="rounded-3xl bg-white border border-black/5 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 text-left cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
                <img 
                  src={graphicDesignShowcaseImg} 
                  alt="Corporate Websites & Custom Web Apps" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />

                {/* Top-Left Lime Circular Badge with Building Icon (Exact match to Finovate Card 3) */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#d4f836] text-black flex items-center justify-center font-bold shadow-md">
                  <Building2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono text-[#d4f836] font-bold uppercase tracking-wider block">
                    Full-Stack React
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    Web Platforms &amp; Apps
                  </h3>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between text-xs text-slate-600 font-semibold border-t border-slate-100">
                <span>Custom Architecture</span>
                <span className="text-slate-900 font-bold group-hover:text-black flex items-center gap-1">
                  Commission <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

            {/* Card 4: Photo Retouch & Frequency Separation (Document Icon Badge) */}
            <div 
              onClick={() => onNavigate('retouch')}
              className="rounded-3xl bg-white border border-black/5 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 text-left cursor-pointer flex flex-col justify-between group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-900">
                <img 
                  src={retouchSpeakerImg} 
                  alt="High-End Portrait Frequency Separation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />

                {/* Top-Left Lime Circular Badge with File/Document Icon (Exact match to Finovate Card 4) */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#d4f836] text-black flex items-center justify-center font-bold shadow-md">
                  <FileText className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono text-[#d4f836] font-bold uppercase tracking-wider block">
                    Pore-Level Fidelity
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    Studio Photo Retouch
                  </h3>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between text-xs text-slate-600 font-semibold border-t border-slate-100">
                <span>Frequency Separation</span>
                <span className="text-slate-900 font-bold group-hover:text-black flex items-center gap-1">
                  Launch Lab <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FINAL CALL TO ACTION (Seamlessly connected to Order Desk)               */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-black/5 text-center">
        <div className="max-w-[1240px] mx-auto rounded-3xl bg-[#12161f] text-white p-8 sm:p-14 space-y-6 shadow-2xl relative overflow-hidden">
          
          <div className="inline-block">
            <span className="px-4 py-1.5 rounded-full bg-white/10 text-[#d4f836] text-xs font-bold uppercase tracking-widest border border-white/15">
              Ready to Collaborate
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight max-w-2xl mx-auto">
            Ready to Build Visual Dominance for Your Brand?
          </h2>

          <p className="text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed font-normal">
            Direct your project to our studio desk in Harare, Zimbabwe. Serving churches, corporate enterprises, and visionary creators worldwide.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => handleStartOrder('church_flyer', 'Final CTA Start Project')}
              className="px-8 py-3.5 rounded-full bg-[#d4f836] hover:bg-[#c2e928] text-black font-bold text-xs uppercase tracking-wider transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-[#d4f836]/25 cursor-pointer"
            >
              <span>Start A Project</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
            >
              <span>Contact Studio Desk</span>
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
