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
  MessageSquare
} from 'lucide-react';
import { sound } from '../lib/soundFx';
import { PortfolioItem } from '../types';

// High-fidelity portfolio visual assets
import realChurchFlyerImg from '../assets/images/real_church_flyer_1787906566871.jpg';
import realEventFlyerImg from '../assets/images/real_event_flyer_1787906580291.jpg';
import prepressCmykImg from '../assets/images/prepress_dominance_cmyk_1793786947690.jpg';
import graphicDesignShowcaseImg from '../assets/images/graphic_design_showcase_1791468112170.jpg';
import agencyStudioDeskImg from '../assets/images/agency_studio_desk_1792749505053.jpg';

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
  onNavigateToOrder,
  portfolioItems = []
}) => {
  const [activeSpotlightIdx, setActiveSpotlightIdx] = useState<number>(0);

  const handleStartOrder = (category?: string, title?: string) => {
    sound.playClick();
    if (onNavigateToOrder) {
      onNavigateToOrder(category || 'church_flyer', title || 'General Studio Inquiry');
    } else {
      onNavigate('order');
    }
  };

  // 4 curated best projects for the Portfolio Spotlight card
  const spotlightProjects = [
    {
      id: 'gospel-keynote',
      title: '3D Gospel Summit Poster',
      category: 'Graphic Design • 3D Print',
      image: realChurchFlyerImg,
      badge: '300 DPI CMYK'
    },
    {
      id: 'prepress-cmyk',
      title: 'Commercial Offset Packaging',
      category: 'Pre-Press • FOGRA39',
      image: prepressCmykImg,
      badge: 'Zero Reprint'
    },
    {
      id: 'corporate-brand',
      title: 'Executive Brand Identity',
      category: 'Branding • Identity',
      image: agencyStudioDeskImg,
      badge: 'Vector Suite'
    },
    {
      id: 'digital-product',
      title: 'Web Platform & Product UI',
      category: 'Digital Products • Web',
      image: graphicDesignShowcaseImg,
      badge: 'Interactive'
    }
  ];

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-[#101722] text-white">
      
      {/* ========================================================================= */}
      {/* 02 | HOME PAGE HERO SECTION (Blueprint Page 3)                            */}
      {/* Left: Kicker + Headline + Concise copy + CTAs                             */}
      {/* Right: Featured Visual / Project Image (One strong, real portfolio image) */}
      {/* ========================================================================= */}
      <section className="relative w-full border-b border-white/10 pt-10 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
        
        {/* Subtle architectural grid pattern */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column (6 to 7 cols): Typography and CTAs */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Kicker: CREATIVE STUDIO • HARARE, ZIMBABWE */}
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                <span>CREATIVE STUDIO</span>
                <span className="text-[#657181]">•</span>
                <span>HARARE, ZIMBABWE</span>
              </div>

              {/* Main Headline from Blueprint Page 3 */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.06]">
                Design that makes your brand impossible to ignore.
              </h1>

              {/* Concise editorial copy letting the work lead */}
              <p className="text-sm sm:text-base text-[#657181] leading-relaxed max-w-xl font-normal">
                High-impact graphic design, sculpted 3D church event posters, corporate visual identities, custom websites, and pre-press print engineering calibrated for digital authority and physical print dominance.
              </p>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartOrder('church_flyer', 'General Studio Inquiry')}
                  className="px-6 sm:px-8 py-3.5 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-[#ff6b00]/20 hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <span className="text-black font-black text-[10px]">■</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onNavigate('products');
                  }}
                  className="px-6 py-3.5 rounded bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>EXPLORE SERVICES</span>
                  <ArrowRight className="w-4 h-4 text-[#ff6b00]" />
                </button>
              </div>

              {/* Quick Trust Badges in quiet text */}
              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#657181] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00]" />
                  <span>300 DPI FOGRA39 CMYK</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>&lt;24–48h Turnaround</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  <span>Direct WhatsApp Review</span>
                </div>
              </div>

            </div>

            {/* Right Column (5 cols): FEATURED VISUAL / PROJECT IMAGE */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[460px] rounded-2xl overflow-hidden border border-white/15 bg-[#151e2c] shadow-2xl group">
                
                {/* Visual Label Top Bar */}
                <div className="px-4 py-2.5 bg-[#101722]/90 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#657181]">
                  <span className="text-white font-bold tracking-wider uppercase text-[10px]">
                    FEATURED PROJECT
                  </span>
                  <span className="text-[#ff6b00] font-bold">PRE-PRESS ARTWORK</span>
                </div>

                {/* Hero Showcase Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-black/40">
                  <img 
                    src={realChurchFlyerImg} 
                    alt="Featured Studio Project Artwork" 
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Overlay Info */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#101722]/90 border border-white/15 backdrop-blur-md">
                    <div className="text-[10px] font-mono text-[#ff6b00] uppercase tracking-wider font-bold">
                      Gospel Keynote Summit
                    </div>
                    <div className="text-sm font-black text-white">
                      Sculpted 3D Metallic Gold Typography
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-[#657181]">
                      <span>300 DPI Pre-Press Ready</span>
                      <button 
                        onClick={() => handleStartOrder('church_flyer', 'Gospel Keynote Summit Style')}
                        className="text-[#ff6b00] hover:text-white font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Commission Style</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3-CARD SPOTLIGHT ROW (Blueprint Page 3)                                    */}
      {/* 1. Portfolio spotlight: Show 3–4 best projects with image, category, title */}
      {/* 2. Services snapshot: Graphic design, websites & web apps, branding, etc.  */}
      {/* 3. Proof & trust: Short testimonials, turnaround promise, standards        */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 border-b border-white/10 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            
            {/* Card 1: Portfolio Spotlight */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 flex flex-col justify-between space-y-6 shadow-xl hover:border-white/20 transition-all text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      Portfolio Spotlight
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-[#657181]">01 / 03</span>
                </div>

                <p className="text-xs text-[#657181] leading-relaxed">
                  A curated preview of our strongest recent client commissions across print and digital media.
                </p>

                {/* 4 Mini Thumbnails with Active Selector */}
                <div className="space-y-2.5 pt-1">
                  {spotlightProjects.map((proj, idx) => {
                    const isSelected = activeSpotlightIdx === idx;
                    return (
                      <div 
                        key={proj.id}
                        onClick={() => {
                          sound.playClick();
                          setActiveSpotlightIdx(idx);
                        }}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                          isSelected 
                            ? 'bg-white/10 border-[#ff6b00]' 
                            : 'bg-black/20 border-white/5 hover:border-white/15'
                        }`}
                      >
                        <img 
                          src={proj.image} 
                          alt={proj.title} 
                          className="w-12 h-12 rounded object-cover shrink-0" 
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-white truncate">
                            {proj.title}
                          </div>
                          <div className="text-[10px] text-[#657181] truncate">
                            {proj.category}
                          </div>
                        </div>
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/5 text-[#ff6b00] shrink-0">
                          {proj.badge}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#657181]">Explore complete gallery</span>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onNavigate('products');
                  }}
                  className="text-xs font-bold text-[#ff6b00] hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View All Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2: Services Snapshot */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 flex flex-col justify-between space-y-6 shadow-xl hover:border-white/20 transition-all text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      Services Snapshot
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-[#657181]">02 / 03</span>
                </div>

                <p className="text-xs text-[#657181] leading-relaxed">
                  Full-spectrum creative engineering across graphic design, software, and brand development.
                </p>

                {/* 4 Core Disciplines */}
                <div className="space-y-3 pt-1">
                  
                  {/* Discipline 1 */}
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <div className="flex items-center gap-2">
                        <Palette className="w-3.5 h-3.5 text-[#ff6b00]" />
                        <span>Graphic Design</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#657181]">Print &amp; Digital</span>
                    </div>
                    <p className="text-[11px] text-[#657181]">
                      Flyers, posters, brochures, event banners, and social media artwork.
                    </p>
                  </div>

                  {/* Discipline 2 */}
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <div className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#ff6b00]" />
                        <span>Websites &amp; Web Apps</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#657181]">Full-Stack</span>
                    </div>
                    <p className="text-[11px] text-[#657181]">
                      High-converting corporate websites, custom web apps, and mobile UI/UX.
                    </p>
                  </div>

                  {/* Discipline 3 */}
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#ff6b00]" />
                        <span>Brand Identity</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#657181]">Strategy</span>
                    </div>
                    <p className="text-[11px] text-[#657181]">
                      Vector logos, brand manuals, and comprehensive corporate collateral.
                    </p>
                  </div>

                  {/* Discipline 4 */}
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <div className="flex items-center gap-2">
                        <Printer className="w-3.5 h-3.5 text-[#ff6b00]" />
                        <span>Video &amp; Pre-Press</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#657181]">300 DPI</span>
                    </div>
                    <p className="text-[11px] text-[#657181]">
                      FOGRA39 commercial CMYK offset separations and promotional video assets.
                    </p>
                  </div>

                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#657181]">Full pricing &amp; deliverables</span>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onNavigate('products');
                  }}
                  className="text-xs font-bold text-[#ff6b00] hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 3: Proof & Trust */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 flex flex-col justify-between space-y-6 shadow-xl hover:border-white/20 transition-all text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff6b00]" />
                    <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      Proof &amp; Trust
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-[#657181]">03 / 03</span>
                </div>

                <p className="text-xs text-[#657181] leading-relaxed">
                  Real client satisfaction, turnaround guarantees, and uncompromised production rigor.
                </p>

                {/* Key Metrics / Guarantees */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 text-left">
                    <div className="text-xl font-black text-white">&lt;24h</div>
                    <div className="text-[10px] font-mono text-[#657181] uppercase">Express Turnaround</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/20 border border-white/5 text-left">
                    <div className="text-xl font-black text-[#ff6b00]">100%</div>
                    <div className="text-[10px] font-mono text-[#657181] uppercase">Print Ready Rate</div>
                  </div>
                </div>

                {/* Testimonial Quote */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <p className="text-xs text-white/90 italic leading-relaxed">
                    "R'tson delivered our international conference artwork with sculpted 3D gold typography and flawless print registration. Zero reprints, pure excellence."
                  </p>
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
                    <span className="font-bold text-white">Apostle J. Makoni</span>
                    <span className="text-[#657181] text-[10px]">Gospel Keynote Summit</span>
                  </div>
                </div>

                {/* Trust standards */}
                <div className="space-y-1.5 text-xs text-[#657181]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>FOGRA39 Commercial Print Certification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Direct WhatsApp Studio Desk Proofing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>High-Resolution Source Files (PSD, PDF, SVG)</span>
                  </div>
                </div>

              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#657181]">Our studio standards</span>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onNavigate('about');
                  }}
                  className="text-xs font-bold text-[#ff6b00] hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* HOW IT WORKS SECTION (Blueprint Page 3)                                    */}
      {/* 01 Brief → 02 Design → 03 Review → 04 Final delivery                       */}
      {/* Explain the process in four simple steps                                  */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-24 border-b border-white/10 bg-[#101722]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12 text-left">
          
          {/* Section Header */}
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
              <span>HOW IT WORKS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Four steps from concept to final delivery.
            </h2>
            <p className="text-xs sm:text-sm text-[#657181]">
              A transparent, battle-tested creative workflow engineered for speed, accuracy, and zero costly reprints.
            </p>
          </div>

          {/* 4-Step Process Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 01 */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 hover:border-[#ff6b00]/50 transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-[#ff6b00]">01</span>
                <span className="text-[10px] font-mono text-[#657181] uppercase">Step One</span>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#ff6b00] transition-colors">
                Brief &amp; Scope
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Submit your project specifications, target audience, brand assets, and reference designs via our streamlined order desk or direct WhatsApp.
              </p>
            </div>

            {/* Step 02 */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 hover:border-[#ff6b00]/50 transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-[#ff6b00]">02</span>
                <span className="text-[10px] font-mono text-[#657181] uppercase">Step Two</span>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#ff6b00] transition-colors">
                Creative Design
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                We craft bespoke visual concepts featuring sculpted 3D typography, volumetric studio lighting, and pore-retained portrait retouching.
              </p>
            </div>

            {/* Step 03 */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 hover:border-[#ff6b00]/50 transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-[#ff6b00]">03</span>
                <span className="text-[10px] font-mono text-[#657181] uppercase">Step Three</span>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#ff6b00] transition-colors">
                Review &amp; Refine
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Review high-res proofs on our live proofing portal. Request adjustments with rapid turnarounds until every millimeter is perfect.
              </p>
            </div>

            {/* Step 04 */}
            <div className="rounded-2xl bg-[#151e2c] border border-white/10 p-6 space-y-4 hover:border-[#ff6b00]/50 transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black font-mono text-[#ff6b00]">04</span>
                <span className="text-[10px] font-mono text-[#657181] uppercase">Step Four</span>
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#ff6b00] transition-colors">
                Final Delivery
              </h3>
              <p className="text-xs text-[#657181] leading-relaxed">
                Receive 300 DPI CMYK pre-press print files, full vector assets, layered source files, and web-optimized digital deliverables ready for action.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* FINAL CALL TO ACTION (Blueprint Page 3)                                    */}
      {/* "Have a project in mind? Start a project or request a quotation.           */}
      {/* Keep the action prominent and consistent."                                 */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 bg-[#151e2c]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#101722] border border-white/15 p-8 sm:p-12 text-left flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-2xl">
            
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                <span>READY TO COLLABORATE</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Have a project in mind? Start a project or request a quotation.
              </h2>
              <p className="text-xs sm:text-sm text-[#657181] leading-relaxed">
                Whether you need a flagship church event poster, corporate web platform, or full brand identity, our studio desk is ready to execute.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => handleStartOrder('church_flyer', 'Final CTA Start Project')}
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
                <span>REQUEST A QUOTE</span>
                <ArrowRight className="w-4 h-4 text-[#ff6b00]" />
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
