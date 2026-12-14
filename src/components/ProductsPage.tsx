import React, { useState } from 'react';
import { 
  ArrowRight, 
  Layers, 
  Printer, 
  Palette, 
  Sparkles, 
  Clock, 
  Check, 
  X,
  ShieldCheck, 
  Calculator,
  Compass,
  Eye,
  Sliders,
  FileCheck,
  Package,
  Send,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { PortfolioItem } from '../types';
import { sound } from '../lib/soundFx';

// High-fidelity portfolio assets
import realChurchFlyerImg from '../assets/images/real_church_flyer_1787906566871.jpg';
import realEventFlyerImg from '../assets/images/real_event_flyer_1787906580291.jpg';
import prepressDominanceImg from '../assets/images/prepress_dominance_cmyk_1793786947690.jpg';
import graphicDesignShowcaseImg from '../assets/images/graphic_design_showcase_1791468112170.jpg';
import brandGoldImg from '../assets/images/brand_strategy_3d_gold_1793786960181.jpg';
import retouchSpeakerImg from '../assets/images/retouch_speaker_portrait_1793783365797.jpg';
import agencyStudioDeskImg from '../assets/images/agency_studio_desk_1792749505053.jpg';

interface ProductsPageProps {
  portfolioItems: PortfolioItem[];
  showcaseVideos?: unknown[];
  onSelectDesignForOrder: (item: PortfolioItem) => void;
  onPreviewItem: (item: PortfolioItem) => void;
  onNavigateToOrder: (category?: string, prefilledTitle?: string, proposedAmount?: number) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  portfolioItems = [],
  onSelectDesignForOrder,
  onPreviewItem,
  onNavigateToOrder
}) => {
  // Active Category Filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Case Study / Project Detail Modal State (Blueprint Page 4 requirement)
  const [caseStudyItem, setCaseStudyItem] = useState<{
    title: string;
    category: string;
    image: string;
    challenge: string;
    solution: string;
    deliverables: string[];
    priceHint: string;
  } | null>(null);

  // Pricing Calculator Toggle
  const [isCalculatorOpen, setIsCalculatorOpen] = useState<boolean>(false);
  const [calcTier, setCalcTier] = useState<'standard' | 'pro' | 'vip'>('pro');
  const [calcQuantity, setCalcQuantity] = useState<number>(1);
  const [calcRush, setCalcRush] = useState<boolean>(false);
  const [calcMotion, setCalcMotion] = useState<boolean>(false);
  const [calcSource, setCalcSource] = useState<boolean>(false);

  const basePrices = { standard: 10, pro: 15, vip: 25 };
  const calculatedTotal = (
    basePrices[calcTier] * calcQuantity +
    (calcRush ? 10 : 0) +
    (calcMotion ? 12 : 0) +
    (calcSource ? 8 : 0)
  );

  // Fallback items if portfolioItems list is empty
  const defaultShowcaseItems = [
    {
      id: 'church_conference_3d',
      title: 'Kingdom International Summit',
      category: 'Graphic Design',
      categoryType: 'graphic',
      image: realChurchFlyerImg,
      badge: '300 DPI CMYK',
      description: 'Flagship church conference poster featuring sculpted 3D gold typography, guest speaker lighting isolation, and CMYK pre-press clearance.',
      challenge: 'Client required a majestic 3D typographic centerpiece that could reproduce flawlessly on both digital feeds and 6x3m billboard vinyl prints.',
      solution: 'Engineered volumetric gold specular maps in 300 DPI FOGRA39 color profile, ensuring 0% ink bleeding and maximum stage impact.',
      deliverables: ['300 DPI Print PDF with 3mm Bleeds', 'Social Media 1:1 & 9:16 Assets', 'Layered PSD Master with Typography'],
      price: 15
    },
    {
      id: 'prepress_fmcg_pack',
      title: 'Commercial Offset Packaging',
      category: 'Print & Pre-Press',
      categoryType: 'print',
      image: prepressDominanceImg,
      badge: 'FOGRA39 Compliant',
      description: 'Zero-defect commercial offset packaging layout with spot varnishing, die-cut vectors, and barcode registration.',
      challenge: 'Manufacturer experienced color shifting on large-scale offset runs with their previous design agency.',
      solution: 'Recalibrated all CMYK plates to European FOGRA39 standards with custom ink limits and trapped die-lines.',
      deliverables: ['Press-Ready High-Res PDF/X-1a', 'Vector Die-Line AI & EPS', '3D Photorealistic Packaging Render'],
      price: 25
    },
    {
      id: 'corporate_web_platform',
      title: 'Financial Tech Platform UI',
      category: 'Digital Products',
      categoryType: 'digital',
      image: graphicDesignShowcaseImg,
      badge: 'Full-Stack React',
      description: 'Bespoke corporate website and digital customer portal built with responsive architecture and secure transaction workflows.',
      challenge: 'Startup needed to transition from legacy static pages to a modern, lightning-fast interactive web application.',
      solution: 'Architected a modular React SPA with deep navy aesthetic, WCAG AA accessibility, and instant quote calculation.',
      deliverables: ['Responsive Web App Codebase', 'Component Design System in Figma', 'SEO & OpenGraph Configuration'],
      price: 120
    },
    {
      id: 'brand_identity_system',
      title: 'Apex Sovereign Brand Identity',
      category: 'Brand Identity',
      categoryType: 'branding',
      image: brandGoldImg,
      badge: 'Vector Suite',
      description: 'Complete visual identity architecture including vector primary marks, color theory, typography hierarchy, and stationary.',
      challenge: 'Executive group required a cohesive corporate identity to establish market dominance across Southern Africa.',
      solution: 'Sculpted a geometric monogram paired with bespoke typography and comprehensive brand guidelines.',
      deliverables: ['Master Vector Logo Files (AI, SVG, EPS)', 'Brand Guidelines Manual (PDF)', 'Corporate Stationery Suite'],
      price: 45
    },
    {
      id: 'executive_summit_flyer',
      title: 'Executive Leadership Gala',
      category: 'Graphic Design',
      categoryType: 'graphic',
      image: realEventFlyerImg,
      badge: 'Event Poster',
      description: 'Refined corporate banquet and summit invitation card with metallic textures, guest speaker portraits, and QR ticket integration.',
      challenge: 'Fast 24-hour turnaround needed for high-profile executive gala after speaker lineup finalized.',
      solution: 'Rapid high-fidelity composition using our express SLA, delivering flawless web and print formats within 18 hours.',
      deliverables: ['A3 & A4 Pre-Press Artwork', 'WhatsApp VIP Invitation Card', 'Ticket QR Pass Templates'],
      price: 15
    },
    {
      id: 'editorial_photo_retouch',
      title: 'Pore-Level Editorial Retouching',
      category: 'Print & Pre-Press',
      categoryType: 'print',
      image: retouchSpeakerImg,
      badge: 'Non-Destructive',
      description: 'Frequency separation skin texture preservation, studio rim lighting harmonization, and non-destructive hair masking.',
      challenge: 'Low-light keynote speaker snapshot needed conversion into a magazine-cover grade portrait.',
      solution: 'Sub-pixel frequency separation to isolate blemishes while preserving authentic micro-pore fidelity.',
      deliverables: ['High-Res 300 DPI TIFF & PNG', 'Transparent Background Cutout', 'Color-Graded Keynote Asset'],
      price: 10
    }
  ];

  // Filter items based on active category
  const filteredProjects = defaultShowcaseItems.filter((item) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'graphic') return item.categoryType === 'graphic';
    if (selectedCategory === 'digital') return item.categoryType === 'digital';
    if (selectedCategory === 'branding') return item.categoryType === 'branding';
    if (selectedCategory === 'print') return item.categoryType === 'print';
    return true;
  });

  const handleSelectPackage = (tier: 'standard' | 'pro' | 'vip', title: string, amount: number) => {
    sound.playClick();
    onNavigateToOrder(
      tier === 'standard' ? 'simple_flyer' : tier === 'pro' ? 'church_flyer' : 'branding',
      title,
      amount
    );
  };

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-[#101722] text-white">
      
      {/* ========================================================================= */}
      {/* 03 | PORTFOLIO / SERVICES & PRICING HERO BANNER (Blueprint Page 4)        */}
      {/* Left: Kicker + Headline + Copy                                            */}
      {/* Right: Featured Visual / Project Image (One strong, real portfolio image) */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-white/10 pt-10 sm:pt-16 pb-14 sm:pb-20 overflow-hidden">
        
        {/* Subtle dot-grid backdrop */}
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
              
              {/* Kicker: SELECTED WORK • BUILT WITH PURPOSE */}
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                <span>SELECTED WORK</span>
                <span className="text-[#657181]">•</span>
                <span>BUILT WITH PURPOSE</span>
              </div>

              {/* Main Headline from Blueprint Page 4 */}
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-tight leading-[1.08]">
                A focused gallery with category filters and larger project previews.
              </h1>

              {/* Concise copy */}
              <p className="text-sm sm:text-base text-[#657181] leading-relaxed max-w-xl font-normal">
                Discover our pre-press event posters, custom web platforms, and corporate brand identities. Every project is built to convert attention into engagement with zero reprint defects.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCalculatorOpen(!isCalculatorOpen)}
                  className="px-6 py-3 rounded bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#ff6b00]" />
                  <span>{isCalculatorOpen ? 'Close Calculator' : 'Pricing Calculator'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateToOrder('church_flyer', 'Catalog Commission', 15)}
                  className="px-6 py-3 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-[#ff6b00]/20 cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <span className="text-black font-black text-[10px]">■</span>
                </button>
              </div>

            </div>

            {/* Right Column (5 cols): FEATURED VISUAL / PROJECT IMAGE */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[440px] rounded-2xl overflow-hidden border border-white/15 bg-[#151e2c] shadow-2xl group">
                <div className="px-4 py-2.5 bg-[#101722]/90 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#657181]">
                  <span className="text-white font-bold tracking-wider uppercase text-[10px]">
                    CATALOGUE SHOWCASE
                  </span>
                  <span className="text-[#ff6b00] font-bold">FOGRA39 CERTIFIED</span>
                </div>

                <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                  <img 
                    src={prepressDominanceImg} 
                    alt="Pre-Press Dominance Master" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722] via-transparent to-transparent opacity-75" />
                  
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#101722]/90 border border-white/15 backdrop-blur-md">
                    <div className="text-[10px] font-mono text-[#ff6b00] uppercase font-bold">
                      Pre-Press Engineering
                    </div>
                    <div className="text-sm font-black text-white">
                      300 DPI CMYK Offset Separations
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3 SERVICE CATEGORY CARDS (Blueprint Page 4)                                */}
      {/* 1. Graphic design: Flyers, posters, brochures and social media artwork     */}
      {/* 2. Digital products: Websites, custom web apps and mobile UI/UX            */}
      {/* 3. Brand identity: Logos, visual systems and corporate collateral          */}
      {/* ========================================================================= */}
      <section className="relative w-full py-14 sm:py-16 border-b border-white/10 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Service 1: Graphic Design */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <Palette className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                Graphic Design
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                Flyers, posters, brochures and social media artwork engineered with sculpted 3D typography and commercial print readiness.
              </p>
              <div className="pt-2 text-xs font-mono text-[#ff6b00] font-bold">
                From $10 • 24h Express SLA
              </div>
            </div>

            {/* Service 2: Digital Products */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                Digital Products
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                Websites, custom web apps and mobile UI/UX crafted with responsive frameworks, clear usability, and high-converting architecture.
              </p>
              <div className="pt-2 text-xs font-mono text-[#ff6b00] font-bold">
                Full-Stack Architecture
              </div>
            </div>

            {/* Service 3: Brand Identity */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 text-left hover:border-white/25 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/10 border border-[#ff6b00]/30 flex items-center justify-center text-[#ff6b00]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-white">
                Brand Identity
              </h2>
              <p className="text-xs text-[#657181] leading-relaxed">
                Logos, visual systems and corporate collateral designed for timeless authority across physical stationary and digital displays.
              </p>
              <div className="pt-2 text-xs font-mono text-[#ff6b00] font-bold">
                Master Vector Suites
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3 STRUCTURAL INFO CARDS (Blueprint Page 4)                                */}
      {/* 1. What is included: Clear deliverables, file formats, revision rules      */}
      {/* 2. Pricing & packages: Show prices / starting prices, explain add-ons      */}
      {/* 3. Request a quote: Send selected service into existing order flow         */}
      {/* ========================================================================= */}
      <section className="relative w-full py-12 sm:py-16 border-b border-white/10 bg-[#151e2c]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Info 1: What is included */}
            <div className="rounded-2xl bg-[#101722] border border-white/10 p-6 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#ff6b00]" />
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  What Is Included
                </h2>
              </div>
              <p className="text-xs text-[#657181] leading-relaxed">
                Clear deliverables, file formats and revision expectations included standard with every commission:
              </p>
              <ul className="space-y-2 text-xs text-white/90">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>300 DPI Print PDF with 3mm Bleeds</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>Social Media Web Assets (1:1 &amp; 9:16)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>2 Comprehensive Revision Rounds</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>Direct WhatsApp Designer Proofing</span>
                </li>
              </ul>
            </div>

            {/* Info 2: Pricing & Packages */}
            <div className="rounded-2xl bg-[#101722] border border-white/10 p-6 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-[#ff6b00]" />
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Pricing &amp; Packages
                </h2>
              </div>
              <p className="text-xs text-[#657181] leading-relaxed">
                Transparent starting rates with clear optional add-ons for motion and source files:
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                  <span className="font-bold text-white">Standard Event Promo</span>
                  <span className="font-mono text-[#ff6b00] font-black">$10</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                  <span className="font-bold text-white">Pro 3D &amp; Pre-Press</span>
                  <span className="font-mono text-[#ff6b00] font-black">$15</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                  <span className="font-bold text-white">VIP Brand Suite</span>
                  <span className="font-mono text-[#ff6b00] font-black">$25</span>
                </div>
              </div>
              <div className="text-[11px] text-[#657181]">
                Optional: Motion video (+ $12), PSD master (+ $8), Rush SLA (+ $10)
              </div>
            </div>

            {/* Info 3: Request a Quote */}
            <div className="rounded-2xl bg-[#101722] border border-white/10 p-6 flex flex-col justify-between space-y-4 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Send className="w-4 h-4 text-[#ff6b00]" />
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                    Request A Quote
                  </h2>
                </div>
                <p className="text-xs text-[#657181] leading-relaxed">
                  Send your project requirements directly into our structured order flow or contact desk for a rapid itemized estimate.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateToOrder('church_flyer', 'Direct Quote Request', 15)}
                  className="w-full py-3 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-[#ff6b00]/20"
                >
                  <span>CONFIGURE ORDER</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </button>
                <div className="text-[10px] text-center font-mono text-[#657181]">
                  Instant WhatsApp or Email Dispatch
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INTERACTIVE PRICING CALCULATOR (Drop-down drawer)                          */}
      {/* ========================================================================= */}
      {isCalculatorOpen && (
        <section className="relative w-full py-8 bg-[#101722] border-b border-white/10">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
            <div className="rounded-2xl bg-[#151e2c] border border-[#ff6b00]/40 p-6 sm:p-8 space-y-6 text-left">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-lg font-black text-white">
                    Interactive Pricing &amp; Specification Calculator
                  </h3>
                  <p className="text-xs text-[#657181]">
                    Compute instantaneous estimates with transparent volume and add-on pricing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCalculatorOpen(false)}
                  className="p-2 rounded bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* Select Tier */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-[#657181] uppercase">1. Select Tier</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['standard', 'pro', 'vip'] as const).map((tierKey) => (
                      <button
                        key={tierKey}
                        type="button"
                        onClick={() => setCalcTier(tierKey)}
                        className={`py-2 px-3 rounded text-xs font-bold capitalize transition-all cursor-pointer ${
                          calcTier === tierKey 
                            ? 'bg-[#ff6b00] text-black font-black' 
                            : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        {tierKey} (${basePrices[tierKey]})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-[#657181] uppercase">
                    2. Quantity: <span className="text-[#ff6b00] font-black">{calcQuantity}</span>
                  </label>
                  <input 
                    type="range" 
                    min={1} 
                    max={10} 
                    value={calcQuantity}
                    onChange={(e) => setCalcQuantity(Number(e.target.value))}
                    className="w-full accent-[#ff6b00] cursor-pointer"
                  />
                </div>

                {/* Add-ons */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-[#657181] uppercase">3. Optional Add-ons</label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setCalcRush(!calcRush)}
                      className={`text-[11px] font-bold px-3 py-1.5 rounded border transition-all cursor-pointer ${
                        calcRush ? 'bg-[#ff6b00] text-black border-[#ff6b00]' : 'border-white/15 text-white/80 bg-white/5'
                      }`}
                    >
                      Rush SLA (+ $10)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcMotion(!calcMotion)}
                      className={`text-[11px] font-bold px-3 py-1.5 rounded border transition-all cursor-pointer ${
                        calcMotion ? 'bg-[#ff6b00] text-black border-[#ff6b00]' : 'border-white/15 text-white/80 bg-white/5'
                      }`}
                    >
                      Motion Reel (+ $12)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcSource(!calcSource)}
                      className={`text-[11px] font-bold px-3 py-1.5 rounded border transition-all cursor-pointer ${
                        calcSource ? 'bg-[#ff6b00] text-black border-[#ff6b00]' : 'border-white/15 text-white/80 bg-white/5'
                      }`}
                    >
                      PSD Master (+ $8)
                    </button>
                  </div>
                </div>
              </div>

              {/* Total & Action */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#657181]">Calculated Amount:</span>
                  <div className="text-3xl font-black text-white">
                    ${calculatedTotal} <span className="text-xs font-normal text-[#657181]">/ USD</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(calcTier, `Calculated ${calcTier.toUpperCase()} Package (${calcQuantity}x)`, calculatedTotal)}
                  className="px-8 py-3 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all shadow-md"
                >
                  <span>PROCEED WITH ESTIMATE</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* FOCUSED GALLERY WITH CATEGORY FILTERS & LARGER PREVIEWS (Blueprint Page 4) */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-24 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          
          {/* Header & Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10 text-left">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Project Showcase Gallery
              </h2>
              <p className="text-xs text-[#657181]">
                Filter by discipline or click any project to view its case study specifications.
              </p>
            </div>

            {/* Category Filter Buttons (Functional Buttons, No pill-pill sandwich) */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Work' },
                { id: 'graphic', label: 'Graphic Design' },
                { id: 'digital', label: 'Digital Products' },
                { id: 'branding', label: 'Brand Identity' },
                { id: 'print', label: 'Print & Pre-Press' }
              ].map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      sound.playClick();
                      setSelectedCategory(cat.id);
                    }}
                    className={`px-3.5 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-[#ff6b00] text-black font-black' 
                        : 'bg-white/5 text-[#657181] hover:text-white hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Larger Project Previews Grid (2-column on desktop for prominent large view) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className="rounded-2xl bg-[#151e2c] border border-white/10 overflow-hidden shadow-xl hover:border-white/25 transition-all text-left flex flex-col justify-between group"
              >
                {/* Large Preview Image */}
                <div 
                  onClick={() => {
                    sound.playClick();
                    setCaseStudyItem({
                      title: project.title,
                      category: project.category,
                      image: project.image,
                      challenge: project.challenge,
                      solution: project.solution,
                      deliverables: project.deliverables,
                      priceHint: `$${project.price}`
                    });
                  }}
                  className="relative aspect-[4/3] bg-black/40 overflow-hidden cursor-pointer"
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151e2c] via-transparent to-transparent opacity-80" />
                  
                  {/* Category & Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-xs font-bold">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#ff6b00] text-black font-black">
                      {project.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-3 py-1.5 rounded bg-black/80 text-white text-xs font-bold flex items-center gap-1 backdrop-blur-xs">
                      <Eye className="w-3.5 h-3.5 text-[#ff6b00]" />
                      <span>Case Study</span>
                    </span>
                  </div>
                </div>

                {/* Project Info & Action */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white group-hover:text-[#ff6b00] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#657181] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setCaseStudyItem({
                          title: project.title,
                          category: project.category,
                          image: project.image,
                          challenge: project.challenge,
                          solution: project.solution,
                          deliverables: project.deliverables,
                          priceHint: `$${project.price}`
                        });
                      }}
                      className="text-xs font-bold text-[#657181] hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigateToOrder('church_flyer', project.title, project.price)}
                      className="text-xs font-black text-[#ff6b00] hover:text-[#ff8800] flex items-center gap-1 cursor-pointer"
                    >
                      <span>Commission (${project.price})</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* PROJECT DETAIL CASE STUDY MODAL (Blueprint Page 4 requirement)             */}
      {/* Challenge, Solution, Deliverables, Gallery and Enquiry Link               */}
      {/* ========================================================================= */}
      {caseStudyItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#151e2c] border border-white/15 p-6 sm:p-8 space-y-6 text-left shadow-2xl overflow-y-auto max-h-[90vh]">
            
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-[#ff6b00] uppercase font-bold tracking-wider">
                  {caseStudyItem.category} Case Study
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {caseStudyItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCaseStudyItem(null)}
                className="p-2 rounded bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Image */}
            <div className="w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-black/40">
              <img 
                src={caseStudyItem.image} 
                alt={caseStudyItem.title} 
                className="w-full h-full object-cover" 
              />
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-[#ff6b00]">
                  The Challenge
                </h4>
                <p className="text-xs text-[#657181] leading-relaxed">
                  {caseStudyItem.challenge}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-emerald-400">
                  The Studio Solution
                </h4>
                <p className="text-xs text-[#657181] leading-relaxed">
                  {caseStudyItem.solution}
                </p>
              </div>
            </div>

            {/* Deliverables */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase text-white">
                Final Deliverables
              </h4>
              <ul className="space-y-1.5 text-xs text-white/90">
                {caseStudyItem.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#ff6b00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#657181]">
                Estimated Base: <strong className="text-white">{caseStudyItem.priceHint}</strong>
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setCaseStudyItem(null)}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const item = caseStudyItem;
                    setCaseStudyItem(null);
                    onNavigateToOrder('church_flyer', item.title, 15);
                  }}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
                >
                  <span>Commission This Style</span>
                  <ArrowRight className="w-3.5 h-3.5 text-black" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
