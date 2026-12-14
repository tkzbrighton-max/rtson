import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Lock, 
  ArrowRight
} from 'lucide-react';
import { sound } from '../lib/soundFx';
import { RtsonLogo } from './RtsonLogo';

interface NavbarProps {
  onNavigate: (page: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order') => void;
  onOpenAdmin: () => void;
  onOpenOrderTracker?: () => void;
  onOpenLiveProofing?: () => void;
  onOpenInvoiceGenerator?: () => void;
  onOpenSelfieStudio?: () => void;
  onSelectStudioView?: (viewId: string) => void;
  activePage: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order' | string;
  isOwnerLoggedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenAdmin,
  activePage,
  isOwnerLoggedIn = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Strictly check if Admin option should be visible (only to the owner)
  const [isAdminVisible, setIsAdminVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (isOwnerLoggedIn) return true;
    if (localStorage.getItem('rtson_admin_visible') === 'true') return true;
    if (sessionStorage.getItem('rtson_admin_authed') === 'true') return true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || params.get('admin') === 'tkzbrighton') {
      localStorage.setItem('rtson_admin_visible', 'true');
      return true;
    }
    return false;
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAdminVisible(
        isOwnerLoggedIn ||
        localStorage.getItem('rtson_admin_visible') === 'true' ||
        sessionStorage.getItem('rtson_admin_authed') === 'true'
      );
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [isOwnerLoggedIn]);

  const navLinks: { id: 'home' | 'about' | 'products' | 'retouch' | 'contact'; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Studio' },
    { id: 'products', label: 'Services & Pricing' },
    { id: 'retouch', label: 'Photo Retouch' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleLinkClick = (page: 'home' | 'about' | 'products' | 'retouch' | 'contact' | 'order') => {
    sound.playClick();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="w-full bg-[#12161f]/90 text-white border-b border-white/10 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo Left: Electric Lime Badge + R'tson Creations */}
        <div 
          onClick={() => handleLinkClick('home')} 
          className="flex items-center gap-2.5 cursor-pointer shrink-0"
        >
          {/* Signature 8-point flower badge in electric lime #d4f836 */}
          <div className="w-6 h-6 rounded-full bg-[#d4f836] text-black flex items-center justify-center font-black text-xs shadow-md">
            <span>✱</span>
          </div>
          <span className="font-bold text-base sm:text-lg tracking-tight text-white">
            R'tson <span className="text-zinc-400 font-normal">Creations</span>
          </span>
        </div>

        {/* Center Primary Links with Subtle Chevrons & Pill Button */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-xs font-medium">
          <button
            onClick={() => handleLinkClick('home')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activePage === 'home' ? 'text-white font-bold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span>Home</span>
            <span className="text-[10px] text-zinc-400">▾</span>
          </button>

          <button
            onClick={() => handleLinkClick('products')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activePage === 'products' ? 'text-white font-bold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span>Services</span>
            <span className="text-[10px] text-zinc-400">▾</span>
          </button>

          <button
            onClick={() => handleLinkClick('products')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activePage === 'products' ? 'text-white font-bold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span>Showcase</span>
            <span className="text-[10px] text-zinc-400">▾</span>
          </button>

          <button
            onClick={() => handleLinkClick('about')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              activePage === 'about' ? 'text-white font-bold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            <span>About</span>
            <span className="text-[10px] text-zinc-400">▾</span>
          </button>

          {/* Frosted Glass Pill Button for Retouch Lab (Mirrors "Insight" in Finovate design) */}
          <button
            onClick={() => handleLinkClick('retouch')}
            className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer backdrop-blur-md ${
              activePage === 'retouch'
                ? 'bg-white text-black font-bold shadow-md'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
            }`}
          >
            Retouch Lab
          </button>
        </nav>

        {/* Right: Search Circle + Admin + Lime CTA Pill */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Circular Glass Search / Quick Action Button */}
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
            title="Search & Explore Catalogue"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/* Admin Terminal Button (Owner Only) */}
          {isAdminVisible && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenAdmin();
              }}
              className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[#d4f836] font-mono font-bold text-[11px] flex items-center gap-1.5 transition-all border border-white/10 cursor-pointer"
              title="Designer Admin Terminal (Owner)"
            >
              <Lock className="w-3 h-3 text-[#d4f836]" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          {/* Electric Chartreuse Pill CTA (Exact match to "Contact Us" in Finovate) */}
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="px-5 py-2 sm:py-2.5 rounded-full bg-[#d4f836] hover:bg-[#c4ec2a] text-black font-bold text-xs tracking-tight transition-transform hover:scale-105 active:scale-95 shadow-md shadow-[#d4f836]/20 cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <span>Contact Us</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>

        </div>
      </div>

      {/* Mobile Menu Dropdown (Deep Navy matching blueprint) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101722] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded text-xs font-black uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-between ${
                    isActive 
                      ? 'bg-[#ff6b00] text-black font-black' 
                      : 'text-[#657181] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <ArrowRight className="w-4 h-4 text-black" />}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#657181]">
            <span>Harare, Zimbabwe</span>
            <button
              onClick={() => handleLinkClick('order')}
              className="text-[#ff6b00] font-bold uppercase tracking-wider text-[11px]"
            >
              Start Order →
            </button>
          </div>
          {/* Admin option in mobile drawer if owner */}
          {isAdminVisible && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="px-3 py-1.5 rounded bg-white/5 text-[#ff6b00] border border-white/10 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3 h-3 text-[#ff6b00]" />
                <span>Admin Terminal</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

