import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Wand2, 
  Upload, 
  Download, 
  MessageSquare, 
  Sparkles, 
  Sliders, 
  Eye, 
  RefreshCw, 
  CheckCircle2, 
  Sun, 
  Contrast, 
  ArrowRight, 
  ShieldCheck, 
  Maximize2, 
  Camera, 
  Play, 
  X, 
  Layers, 
  SlidersHorizontal,
  SplitSquareVertical,
  Check,
  Zap,
  Image as ImageIcon,
  RotateCw,
  Crop,
  Scissors,
  CheckCheck,
  ChevronRight,
  Flame,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sound } from '../lib/soundFx';

// Local high-fidelity portraits for demo & processing
import executivePortraitImg from '../assets/images/retouch_executive_portrait_1793783365483.jpg';
import speakerPortraitImg from '../assets/images/retouch_speaker_portrait_1793783365797.jpg';
import brightonPortraitImg from '../assets/images/brighton_founder_laptop_1790843148910.jpg';

// Direct path to the uploaded Aftershoot AI workflow reference image
const AFTERSHOOT_REFERENCE_IMG = '/assets/aistudio/The_AI-Powered_Photography_Workflow__What_to____b9008c00.jpeg';

interface RetouchDeskPageProps {
  onNavigate: (page: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order') => void;
  onTransferToOrder?: (dataUrl: string, summary?: string) => void;
}

// Preset model definitions
interface ModelItem {
  id: string;
  name: string;
  role: string;
  category: 'editorial' | 'gospel' | 'executive' | 'director';
  originalSrc: string;
  retouchedSrc: string;
  specs: string;
  description: string;
}

const DEMO_MODELS: ModelItem[] = [
  {
    id: 'aftershoot_editorial',
    name: 'Elena Rostova',
    role: 'Editorial & High-Fashion Model',
    category: 'editorial',
    originalSrc: AFTERSHOOT_REFERENCE_IMG,
    retouchedSrc: AFTERSHOOT_REFERENCE_IMG,
    specs: 'Studio Chiaroscuro • 300 DPI Pre-Press Ready',
    description: 'Natural pore retention with balanced porcelain skin smoothing and eye iris illumination.'
  },
  {
    id: 'gospel_speaker',
    name: 'Apostle J. Makoni',
    role: 'Gospel Conference Keynote Speaker',
    category: 'gospel',
    originalSrc: speakerPortraitImg,
    retouchedSrc: speakerPortraitImg,
    specs: 'Volumetric Gold Rim Light • Non-Destructive Hair Mask',
    description: 'Directional stage lighting harmonization designed to blend with 3D metallic gold flyer typography.'
  },
  {
    id: 'corporate_exec',
    name: 'Dr. T. Sithole',
    role: 'Corporate Executive Director',
    category: 'executive',
    originalSrc: executivePortraitImg,
    retouchedSrc: executivePortraitImg,
    specs: 'Micro-Pore Skin Texture • Balanced Key Light',
    description: 'Authentic anti-plastic retouching calibrated for annual company reports and keynote summits.'
  },
  {
    id: 'studio_director',
    name: 'Brighton (Director)',
    role: 'Atelier Director Portrait',
    category: 'director',
    originalSrc: brightonPortraitImg,
    retouchedSrc: brightonPortraitImg,
    specs: 'Natural Lighting Harmonization • Studio Workstation',
    description: 'Clean background depth separation with studio highlight preservation.'
  }
];

// Aftershoot lens ring icon
const AftershootLensRing: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" className="text-zinc-600" />
    <path 
      d="M16 2 A 14 14 0 0 1 30 16" 
      stroke="#ff6b00" 
      strokeWidth="3.5" 
      strokeLinecap="round" 
    />
    <path 
      d="M30 16 A 14 14 0 0 1 16 30" 
      stroke="#06b6d4" 
      strokeWidth="3.5" 
      strokeLinecap="round" 
    />
    <circle cx="16" cy="16" r="6" fill="#ff6b00" className="animate-pulse" />
  </svg>
);

export const RetouchDeskPage: React.FC<RetouchDeskPageProps> = ({ 
  onNavigate, 
  onTransferToOrder 
}) => {
  // Selected Model / Upload
  const [selectedModel, setSelectedModel] = useState<ModelItem>(DEMO_MODELS[0]);
  const [customUploadedImg, setCustomUploadedImg] = useState<string | null>(null);

  // Active Tool Tab: 'slider' | 'skin' | 'features' | 'lighting' | 'presets'
  const [activeInspectorTab, setActiveInspectorTab] = useState<'skin' | 'features' | 'lighting' | 'presets'>('skin');

  // View Mode: 'split' | 'side_by_side' | 'retouched' | 'original'
  const [viewMode, setViewMode] = useState<'split' | 'side_by_side' | 'retouched' | 'original'>('split');
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // Before / After Split Position (0% to 100%)
  const [splitPos, setSplitPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Inspector Sliders
  const [skinSmoothing, setSkinSmoothing] = useState<number>(85);
  const [blemishRemoval, setBlemishRemoval] = useState<number>(90);
  const [frequencySeparation, setFrequencySeparation] = useState<number>(75);
  const [eyeBrightness, setEyeBrightness] = useState<number>(80);
  const [teethWhitening, setTeethWhitening] = useState<number>(70);
  const [lipHydration, setLipHydration] = useState<number>(65);
  const [hairFlyaways, setHairFlyaways] = useState<number>(85);
  const [studioRimLight, setStudioRimLight] = useState<number>(60);
  const [cmykCalibration, setCmykCalibration] = useState<number>(95);

  // Showcase comparison card state (which transformation card is toggled)
  const [showcaseToggles, setShowcaseToggles] = useState<Record<string, 'retouched' | 'original'>>({
    gospel: 'retouched',
    executive: 'retouched',
    editorial: 'retouched'
  });

  // Success Feedback Toast
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const activeImageSrc = customUploadedImg || selectedModel.originalSrc;

  // Handle Dragging Split Line across portrait
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updateSplitPosition(e.clientX);
  };

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!isDragging) return;
    updateSplitPosition(e.clientX);
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    } else {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  const updateSplitPosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSplitPos(percentage);
  };

  // Preset Configurations
  const applyPreset = (presetName: string) => {
    sound.playClick();
    if (presetName === 'gospel') {
      setSkinSmoothing(90);
      setBlemishRemoval(95);
      setFrequencySeparation(85);
      setEyeBrightness(90);
      setTeethWhitening(85);
      setLipHydration(70);
      setStudioRimLight(85);
      setHairFlyaways(90);
      setCmykCalibration(100);
      setFeedbackMsg('Applied: Gospel Speaker 300 DPI Pre-Press Preset');
    } else if (presetName === 'corporate') {
      setSkinSmoothing(65);
      setBlemishRemoval(80);
      setFrequencySeparation(90);
      setEyeBrightness(60);
      setTeethWhitening(65);
      setLipHydration(50);
      setStudioRimLight(40);
      setHairFlyaways(75);
      setCmykCalibration(95);
      setFeedbackMsg('Applied: Corporate Executive Authentic Pore Retention');
    } else if (presetName === 'editorial') {
      setSkinSmoothing(95);
      setBlemishRemoval(98);
      setFrequencySeparation(80);
      setEyeBrightness(95);
      setTeethWhitening(90);
      setLipHydration(85);
      setStudioRimLight(70);
      setHairFlyaways(95);
      setCmykCalibration(90);
      setFeedbackMsg('Applied: High-Fashion Porcelain Frequency Separation');
    }
    setTimeout(() => setFeedbackMsg(''), 3500);
  };

  const handleResetSliders = () => {
    sound.playClick();
    setSkinSmoothing(85);
    setBlemishRemoval(90);
    setFrequencySeparation(75);
    setEyeBrightness(80);
    setTeethWhitening(70);
    setLipHydration(65);
    setHairFlyaways(85);
    setStudioRimLight(60);
    setCmykCalibration(95);
    setSplitPos(50);
    setFeedbackMsg('Reset adjustments to Aftershoot default balance.');
    setTimeout(() => setFeedbackMsg(''), 3000);
  };

  // Custom User Photo Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        sound.playSuccess();
        setCustomUploadedImg(result);
        setFeedbackMsg(`Uploaded custom photo: ${file.name}`);
        setTimeout(() => setFeedbackMsg(''), 3500);
      }
    };
    reader.readAsDataURL(file);
  };

  // Direct WhatsApp Commission
  const handleSendToWhatsApp = () => {
    sound.playClick();
    const text = encodeURIComponent(
      `Hello R'tson Creations Studio Desk! I just calibrated a portrait in the Photo Retouch Studio with specs:\n• Subject: ${customUploadedImg ? 'Custom User Upload' : selectedModel.name}\n• Skin Smoothing: ${skinSmoothing}%\n• Eye Brightness: ${eyeBrightness}%\n• Studio Rim Light: ${studioRimLight}%\n• FOGRA39 CMYK Calibration: ${cmykCalibration}%\n\nPlease review and incorporate this retouched master into my flyer artwork.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  // Transfer to Order Flow
  const handleTransferRetouch = () => {
    sound.playSuccess();
    if (onTransferToOrder) {
      onTransferToOrder(
        activeImageSrc,
        `Aftershoot AI Retouched Portrait (${customUploadedImg ? 'Custom Upload' : selectedModel.name}) calibrated at ${skinSmoothing}% smoothing and ${cmykCalibration}% CMYK.`
      );
    } else {
      onNavigate('order');
    }
  };

  const scrollToWorkbench = () => {
    sound.playClick();
    const el = document.getElementById('retouch-workbench');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full overflow-x-hidden font-sans select-none bg-[#0e1117] text-white">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO: EDITORIAL REDESIGN FOR PHOTO RETOUCHING                */}
      {/* High-impact presentation with live Aftershoot AI branding and direct CTAs */}
      {/* ========================================================================= */}
      <section className="relative w-full bg-gradient-to-b from-[#141822] via-[#0e1117] to-[#0e1117] border-b border-white/10 pt-10 sm:pt-16 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Ambient atmospheric glow in Studio Orange & Cyan */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#ff6b00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#06b6d4]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-10 relative z-10">
          
          {/* Top Breadcrumb & Status */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-[#ff6b00] uppercase tracking-widest">
                R'tson Creations Atelier
              </span>
              <span className="text-white/40">•</span>
              <span className="text-zinc-400 font-mono text-[11px]">
                Powered by Aftershoot AI Engine
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-300 font-mono text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Frequency Separation Ready • 300 DPI CMYK</span>
            </div>
          </div>

          {/* Hero Headline & Value Proposition Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column (7 cols): Editorial Typography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-zinc-200 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#ff6b00]" />
                <span>Next-Gen Portrait Mastery</span>
              </div>

              <h1 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.08]">
                Pore-Level Fidelity. <br />
                <span className="text-[#ff6b00]">
                  Volumetric Studio Rim Light.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal max-w-xl">
                We eliminate artificial plastic skin and muddy print shadows. Every portrait is sculpted with mathematical frequency separation, micro hair-strand isolation, and FOGRA39 CMYK calibration engineered to dominate 300 DPI billboard prints and digital summit campaigns.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToWorkbench}
                  className="px-6 sm:px-8 py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-[#ff6b00]/30 transition-all hover:scale-105 active:scale-95 cursor-pointer min-h-[44px]"
                >
                  <Wand2 className="w-4 h-4 fill-black" />
                  <span>Launch Live Workbench</span>
                </button>

                <label className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2 cursor-pointer min-h-[44px]">
                  <Upload className="w-4 h-4 text-[#ff6b00]" />
                  <span>Upload Your Photo</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                    className="hidden" 
                  />
                </label>

                <button
                  type="button"
                  onClick={() => onNavigate('order')}
                  className="text-xs font-bold text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
                >
                  <span>Order Design with Retouch</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#ff6b00]" />
                </button>
              </div>

              {/* 3 Metric Badges (Zero-Pill Discipline: Unboxed Text) */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-zinc-400">
                <div>
                  <strong className="block text-xl font-black text-white">0%</strong>
                  <span>Plastic Blur (Pores Retained)</span>
                </div>
                <div className="hidden sm:block text-white/20">|</div>
                <div>
                  <strong className="block text-xl font-black text-white">300 DPI</strong>
                  <span>FOGRA39 Commercial Gamut</span>
                </div>
                <div className="hidden sm:block text-white/20">|</div>
                <div>
                  <strong className="block text-xl font-black text-white">&lt; 15 min</strong>
                  <span>Express Studio Clearance</span>
                </div>
              </div>

            </div>

            {/* Right Column (5 cols): Interactive Mini Preview Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl bg-[#141822] border border-white/15 p-4 shadow-2xl space-y-3 relative group">
                
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black">
                  <img 
                    src={selectedModel.retouchedSrc} 
                    alt={selectedModel.name}
                    className="w-full h-full object-cover filter contrast-110 brightness-105" 
                  />
                  
                  {/* Subtle rim light overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75" />

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 border border-white/20 text-[10px] font-mono font-bold text-white backdrop-blur-md">
                    Featured: {selectedModel.name}
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#ff6b00] text-black text-[10px] font-mono font-black shadow-md">
                    300 DPI MASTER
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-mono text-zinc-300">{selectedModel.role}</span>
                    <button
                      type="button"
                      onClick={scrollToWorkbench}
                      className="px-3 py-1 rounded-md bg-white text-black font-black text-[10px] uppercase hover:bg-[#ff6b00] transition-colors cursor-pointer"
                    >
                      Inspect Sliders
                    </button>
                  </div>
                </div>

                <div className="text-left space-y-1 px-1">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Non-Destructive Dual-Frequency Split</span>
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {selectedModel.description}
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. THE INTERACTIVE WORKBENCH: FULL-BLEED PROFESSIONAL RETOUCH STUDIO       */}
      {/* Interactive before/after split slider + Live Aftershoot Adjustment Sliders */}
      {/* ========================================================================= */}
      <section id="retouch-workbench" className="relative w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0e1117]">
        
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Workbench Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/10 text-left">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                Interactive Studio Canvas
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Live Retouch &amp; Pre-Press Workbench
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-zinc-400">Subject:</span>
              <div className="flex items-center gap-1.5 bg-[#141822] p-1 rounded-xl border border-white/10">
                {DEMO_MODELS.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setSelectedModel(model);
                      setCustomUploadedImg(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedModel.id === model.id && !customUploadedImg
                        ? 'bg-[#ff6b00] text-black font-black shadow-md'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {model.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Feedback Alert */}
          {feedbackMsg && (
            <div className="w-full bg-[#ff6b00] text-black text-xs font-black py-2 px-4 rounded-xl text-center tracking-wide shadow-lg animate-fadeIn">
              {feedbackMsg}
            </div>
          )}

          {/* Workbench Grid: Left Split Canvas + Right Pro Slider Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* =================================================================== */}
            {/* LEFT / CENTER STAGE (8 cols): DRAGGABLE SPLIT COMPARISON VIEWER      */}
            {/* =================================================================== */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-4">
              
              {/* Canvas Header Bar */}
              <div className="flex items-center justify-between text-xs text-zinc-400 bg-[#141822] p-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase text-[#ff6b00] font-bold">Active:</span>
                  <span className="font-bold text-white">
                    {customUploadedImg ? 'Custom User Upload' : selectedModel.name}
                  </span>
                  <span className="hidden sm:inline text-zinc-500 font-mono text-[10px]">
                    ({selectedModel.specs})
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline">
                    Drag divider &bull; Zoom: {zoomLevel}%
                  </span>
                  <div className="flex items-center gap-1 bg-[#1c2230] p-1 rounded-md border border-white/10">
                    <button 
                      type="button" 
                      onClick={() => setZoomLevel(Math.max(75, zoomLevel - 15))}
                      className="px-2 py-0.5 hover:text-white font-mono font-bold text-xs"
                      title="Zoom Out"
                    >
                      -
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setZoomLevel(100)}
                      className="px-1 text-[10px] font-mono text-white"
                    >
                      Reset
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setZoomLevel(Math.min(150, zoomLevel + 15))}
                      className="px-2 py-0.5 hover:text-white font-mono font-bold text-xs"
                      title="Zoom In"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* The Interactive Before / After Split Slider Container */}
              <div 
                ref={containerRef}
                onPointerDown={handlePointerDown}
                className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/15 bg-black cursor-ew-resize group touch-none select-none"
                style={{
                  transform: `scale(${zoomLevel / 100})`,
                  transformOrigin: 'center center',
                  transition: isDragging ? 'none' : 'transform 0.2s ease-out'
                }}
              >
                
                {/* 1. RETOUCHED LAYER (FULL BACKGROUND LAYER) */}
                <div className="absolute inset-0 w-full h-full">
                  <img 
                    src={activeImageSrc} 
                    alt="Retouched Layer" 
                    className="w-full h-full object-cover object-center"
                    style={{
                      filter: `
                        contrast(${100 + eyeBrightness * 0.12}%)
                        brightness(${100 + studioRimLight * 0.08}%)
                        saturate(${100 + lipHydration * 0.15}%)
                      `
                    }}
                  />

                  {/* High-frequency smoothing overlay simulating AI Aftershoot pore finish */}
                  <div 
                    className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                    style={{
                      backgroundColor: 'rgba(255, 230, 210, 0.15)',
                      opacity: skinSmoothing / 100
                    }}
                  />

                  {/* Studio Rim Light Effect */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 75% 30%, rgba(255,107,0,${studioRimLight * 0.0035}) 0%, transparent 60%)`
                    }}
                  />

                  {/* Tag Label: AI Retouched Right */}
                  <div className="absolute top-4 right-4 z-20 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-emerald-500 text-black font-mono font-black text-[10px] uppercase tracking-wider shadow-lg">
                      AI Retouched &bull; 300 DPI
                    </span>
                  </div>
                </div>

                {/* 2. ORIGINAL RAW LAYER (PERFECT 1:1 CLIPPED WITH GPU CLIP-PATH) */}
                <div 
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${100 - splitPos}% 0 0)`
                  }}
                >
                  <img 
                    src={activeImageSrc} 
                    alt="Original Raw Layer" 
                    className="w-full h-full object-cover object-center filter grayscale-[15%] contrast-95 brightness-95"
                  />

                  {/* Tag Label: Raw Original Left */}
                  <div className="absolute top-4 left-4 z-20 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-black/85 text-white font-mono font-bold text-[10px] uppercase tracking-wider border border-white/20 backdrop-blur-xs">
                      Raw Original
                    </span>
                  </div>
                </div>

                {/* 3. SPLIT HANDLE LINE (Exact Red/Cyan Split from Image 2 with 48px touch target) */}
                <div 
                  className="absolute top-0 bottom-0 z-30 pointer-events-none -translate-x-1/2 flex flex-col items-center justify-center"
                  style={{ left: `${splitPos}%` }}
                >
                  {/* Vertical line with cyan top & orange bottom gradient */}
                  <div className="w-0.5 h-full bg-gradient-to-b from-[#06b6d4] via-white to-[#ff6b00] shadow-[0_0_12px_rgba(6,182,212,0.9)]" />

                  {/* Center Handle Icon Circle (min 44px touch target) */}
                  <div className="absolute w-10 h-10 rounded-full bg-[#141822] border-2 border-white text-white flex items-center justify-center shadow-2xl pointer-events-auto cursor-ew-resize hover:scale-110 active:scale-95 transition-transform touch-none">
                    <SplitSquareVertical className="w-4 h-4 text-[#ff6b00]" />
                  </div>
                </div>

              </div>

              {/* Bottom Canvas Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#141822] border border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <label className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors border border-white/15">
                    <Upload className="w-3.5 h-3.5 text-[#ff6b00]" />
                    <span>Upload Custom Photo</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileUpload} 
                      className="hidden" 
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleResetSliders}
                    className="px-3 py-2 rounded-xl text-zinc-400 hover:text-white font-mono text-[11px] transition-colors cursor-pointer"
                  >
                    Reset Defaults
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTransferRetouch}
                    className="px-5 py-2.5 rounded-xl bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-[#ff6b00]/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                    <span>Use On Flyer Artwork</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendToWhatsApp}
                    className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-black text-xs flex items-center gap-1.5 shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    title="Send specs to WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>

            </div>

            {/* =================================================================== */}
            {/* RIGHT PRO INSPECTOR PANEL (5 cols): TABBED PRECISION ADJUSTMENTS   */}
            {/* =================================================================== */}
            <div className="lg:col-span-5 xl:col-span-4 bg-[#141822] border border-white/15 rounded-3xl p-5 space-y-5 text-left select-none shadow-2xl">
              
              {/* Header: Inspector Navigation Tabs */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <AftershootLensRing className="w-5 h-5" />
                  <span className="font-mono font-black text-sm text-white">Aftershoot Pro</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  AI Calibrated
                </span>
              </div>

              {/* Inspector Mode Segmented Tabs */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-[#0e1117] rounded-xl border border-white/10 text-[10px] font-mono font-bold">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveInspectorTab('skin');
                  }}
                  className={`py-1.5 rounded-lg transition-colors cursor-pointer text-center ${
                    activeInspectorTab === 'skin' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Skin
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveInspectorTab('features');
                  }}
                  className={`py-1.5 rounded-lg transition-colors cursor-pointer text-center ${
                    activeInspectorTab === 'features' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Face
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveInspectorTab('lighting');
                  }}
                  className={`py-1.5 rounded-lg transition-colors cursor-pointer text-center ${
                    activeInspectorTab === 'lighting' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setActiveInspectorTab('presets');
                  }}
                  className={`py-1.5 rounded-lg transition-colors cursor-pointer text-center ${
                    activeInspectorTab === 'presets' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Presets
                </button>
              </div>

              {/* TAB 1: SKIN & COMPLEXION */}
              {activeInspectorTab === 'skin' && (
                <div className="space-y-4 pt-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Skin Smoothing</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{skinSmoothing}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={skinSmoothing}
                      onChange={(e) => setSkinSmoothing(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Soft-light frequency separation overlay.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Blemish &amp; Spot Removal</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{blemishRemoval}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={blemishRemoval}
                      onChange={(e) => setBlemishRemoval(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Automatic spot isolation without texture smear.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Frequency Texture Retention</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{frequencySeparation}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={frequencySeparation}
                      onChange={(e) => setFrequencySeparation(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Pore-level sharpness preservation.</p>
                  </div>
                </div>
              )}

              {/* TAB 2: FACIAL FEATURES */}
              {activeInspectorTab === 'features' && (
                <div className="space-y-4 pt-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Eye Iris Brightness</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{eyeBrightness}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={eyeBrightness}
                      onChange={(e) => setEyeBrightness(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Dynamic catchlight enhancement.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Teeth Whitening</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{teethWhitening}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={teethWhitening}
                      onChange={(e) => setTeethWhitening(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Natural ivory desaturation pass.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Lip Color Hydration</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{lipHydration}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={lipHydration}
                      onChange={(e) => setLipHydration(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Warm vibrance and natural specular gloss.</p>
                  </div>
                </div>
              )}

              {/* TAB 3: LIGHTING & PRE-PRESS */}
              {activeInspectorTab === 'lighting' && (
                <div className="space-y-4 pt-1">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Studio Rim Glow</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{studioRimLight}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={studioRimLight}
                      onChange={(e) => setStudioRimLight(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Directional key &amp; rim light simulation.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">FOGRA39 CMYK Tone Pass</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{cmykCalibration}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={cmykCalibration}
                      onChange={(e) => setCmykCalibration(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Commercial offset press ink density audit.</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-bold">Flyaway Hair Suppression</span>
                      <span className="font-mono text-[#ff6b00] font-bold">{hairFlyaways}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={0} 
                      max={100} 
                      value={hairFlyaways}
                      onChange={(e) => setHairFlyaways(Number(e.target.value))}
                      className="w-full accent-[#ff6b00] h-2 bg-neutral-800 rounded-lg cursor-pointer"
                    />
                    <p className="text-[10px] text-zinc-500">Sub-pixel edge feathering.</p>
                  </div>
                </div>
              )}

              {/* TAB 4: 1-CLICK STUDIO PRESETS */}
              {activeInspectorTab === 'presets' && (
                <div className="space-y-3 pt-1">
                  <button
                    type="button"
                    onClick={() => applyPreset('gospel')}
                    className="w-full p-3 rounded-xl bg-[#1c2230] hover:bg-[#ff6b00] hover:text-black border border-white/10 text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase tracking-wider">Gospel Speaker 3D</span>
                      <Flame className="w-3.5 h-3.5 text-[#ff6b00] group-hover:text-black" />
                    </div>
                    <p className="text-[10px] text-zinc-400 group-hover:text-black/80 pt-0.5">
                      Volumetric gold rim light and high-contrast stage lighting.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => applyPreset('corporate')}
                    className="w-full p-3 rounded-xl bg-[#1c2230] hover:bg-[#ff6b00] hover:text-black border border-white/10 text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase tracking-wider">Corporate Executive</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-[#ff6b00] group-hover:text-black" />
                    </div>
                    <p className="text-[10px] text-zinc-400 group-hover:text-black/80 pt-0.5">
                      Balanced authentic pore retention for board reports &amp; websites.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => applyPreset('editorial')}
                    className="w-full p-3 rounded-xl bg-[#1c2230] hover:bg-[#ff6b00] hover:text-black border border-white/10 text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase tracking-wider">High-Fashion Editorial</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#ff6b00] group-hover:text-black" />
                    </div>
                    <p className="text-[10px] text-zinc-400 group-hover:text-black/80 pt-0.5">
                      Porcelain chiaroscuro frequency separation and specular eyes.
                    </p>
                  </button>
                </div>
              )}

              {/* Bottom Transfer Card */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <button
                  type="button"
                  onClick={handleTransferRetouch}
                  className="w-full py-3.5 rounded-xl bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-[#ff6b00]/30 transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                  <span>Transfer To Order Flow</span>
                </button>

                <p className="text-[10px] text-zinc-500 text-center font-mono">
                  Calibrated settings will be attached directly to your flyer brief.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 3. TRANSFORMATION SHOWCASE CARDS: EDITORIAL BEFORE / AFTER EXAMPLES        */}
      {/* Visual proof across Gospel, Executive, and Editorial disciplines          */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#12161f]">
        
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
              Proven Transformations
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Before &amp; After Studio Masters
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              Click either state to inspect how frequency separation and rim lighting transform everyday captures into billboard-ready masters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Gospel Keynote Speaker */}
            <div className="rounded-3xl bg-[#181d26] border border-white/10 p-5 space-y-4 shadow-xl text-left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black group">
                <img 
                  src={speakerPortraitImg} 
                  alt="Gospel Speaker Transformation" 
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    showcaseToggles.gospel === 'retouched' 
                      ? 'contrast-115 brightness-105' 
                      : 'grayscale-[35%] contrast-90 brightness-90'
                  }`}
                />
                
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-[10px] font-mono font-bold text-white">
                  {showcaseToggles.gospel === 'retouched' ? 'AI Retouched (300 DPI)' : 'Raw Camera Original'}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-black/80 p-0.5 rounded-lg border border-white/20">
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, gospel: 'original' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.gospel === 'original' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, gospel: 'retouched' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.gospel === 'retouched' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-black text-white">Gospel Summit Keynote</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Stage lighting is harmonized and volumetric gold rim lighting is introduced to blend with metallic event typography.
                </p>
              </div>
            </div>

            {/* Card 2: Corporate Executive */}
            <div className="rounded-3xl bg-[#181d26] border border-white/10 p-5 space-y-4 shadow-xl text-left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black group">
                <img 
                  src={executivePortraitImg} 
                  alt="Corporate Executive Transformation" 
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    showcaseToggles.executive === 'retouched' 
                      ? 'contrast-115 brightness-105' 
                      : 'grayscale-[35%] contrast-90 brightness-90'
                  }`}
                />
                
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-[10px] font-mono font-bold text-white">
                  {showcaseToggles.executive === 'retouched' ? 'AI Retouched (300 DPI)' : 'Raw Camera Original'}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-black/80 p-0.5 rounded-lg border border-white/20">
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, executive: 'original' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.executive === 'original' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, executive: 'retouched' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.executive === 'retouched' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-black text-white">Executive Board Portrait</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Natural pore texture is 100% retained while background noise, flyaway hair strands, and uneven fluorescent lighting are corrected.
                </p>
              </div>
            </div>

            {/* Card 3: High-Fashion Editorial */}
            <div className="rounded-3xl bg-[#181d26] border border-white/10 p-5 space-y-4 shadow-xl text-left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black group">
                <img 
                  src={AFTERSHOOT_REFERENCE_IMG} 
                  alt="High-Fashion Editorial Transformation" 
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    showcaseToggles.editorial === 'retouched' 
                      ? 'contrast-115 brightness-105' 
                      : 'grayscale-[35%] contrast-90 brightness-90'
                  }`}
                />
                
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 text-[10px] font-mono font-bold text-white">
                  {showcaseToggles.editorial === 'retouched' ? 'AI Retouched (300 DPI)' : 'Raw Camera Original'}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-black/80 p-0.5 rounded-lg border border-white/20">
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, editorial: 'original' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.editorial === 'original' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowcaseToggles(prev => ({ ...prev, editorial: 'retouched' }))}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                        showcaseToggles.editorial === 'retouched' ? 'bg-[#ff6b00] text-black font-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-black text-white">Editorial Beauty &amp; Fashion</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Porcelain frequency separation with iris catchlights, lip hydration, and non-destructive hair strand boundary masking.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 4. THE 4 PILLARS OF STUDIO RETOUCHING EXCELLENCE                           */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0e1117]">
        
        <div className="max-w-7xl mx-auto space-y-12 text-left">
          
          <div className="space-y-2 border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
                Studio Quality Standard
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Why Professional Retouching Matters
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-400 max-w-sm">
              Standard phone filters destroy skin texture. Our mathematical frequency separation preserves human dignity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-3xl bg-[#141822] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <Wand2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-white">Frequency Separation</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Separates spatial high-frequency texture from low-frequency color tones, smoothing imperfections while preserving 100% real skin pores.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#141822] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-white">Volumetric Rim Lighting</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sculpts realistic directional highlights on shoulders and hair to seamlessly integrate subjects with 3D metallic flyer typography.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#141822] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-white">Sub-Pixel Hair Masking</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Individual hair strands and edge transitions are cleanly isolated without artificial plastic halos or green fringe artifacts.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#141822] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/15 text-[#ff6b00] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-white">FOGRA39 CMYK Clearance</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Calibrated to prevent dark, muddy portrait reproduction on commercial offset presses, guaranteeing brilliant print clarity.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 5. CALL TO ACTION FOOTER                                                  */}
      {/* ========================================================================= */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#141822] via-[#1a202c] to-[#141822] border-t border-white/10 text-center">
        
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b00] uppercase">
            Start Your Commission
          </span>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Have Photos Ready for a Master Flyer?
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Upload your raw images and Brighton’s atelier will handle the background cutout, frequency separation, and 300 DPI pre-press integration directly into your flyer.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleTransferRetouch}
              className="px-8 py-3.5 rounded-full bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-[#ff6b00]/30 transition-all hover:scale-105 active:scale-95 cursor-pointer min-h-[44px]"
            >
              <span>Attach Photos to Order</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>

            <button
              type="button"
              onClick={handleSendToWhatsApp}
              className="px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Photo Review</span>
            </button>
          </div>
        </div>

      </section>

    </div>
  );
};
