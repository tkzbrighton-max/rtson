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
    <header className="w-full bg-[#101722] text-white border-b border-white/10 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo Left: R'TSON CREATIONS */}
        <div 
          onClick={() => handleLinkClick('home')} 
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <div className="flex items-center gap-2">
            <span className="font-black text-base sm:text-lg tracking-wider text-white uppercase">
              R'TSON <span className="text-[#ff6b00]">CREATIONS</span>
            </span>
          </div>
        </div>

        {/* Center Primary Links: HOME ABOUT SERVICES RETOUCH CONTACT (Clean unboxed typography) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold uppercase tracking-wider">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive 
                    ? 'text-white font-black' 
                    : 'text-[#657181] hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ff6b00]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Admin (if visible) + "START A PROJECT ■" Button */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Admin Terminal Button (Visible to Owner) */}
          {isAdminVisible && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenAdmin();
              }}
              className="px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-[#ff6b00] font-mono font-bold text-[11px] flex items-center gap-1.5 transition-all border border-white/10 cursor-pointer"
              title="Designer Admin Terminal (Owner)"
            >
              <Lock className="w-3 h-3 text-[#ff6b00]" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          {/* Primary Blueprint CTA: START A PROJECT ■ */}
          <button
            type="button"
            onClick={() => handleLinkClick('order')}
            className="px-4 sm:px-5 py-2.5 sm:py-3 rounded bg-[#ff6b00] hover:bg-[#ff7a00] text-black font-black text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 group hover:shadow-lg hover:shadow-[#ff6b00]/20 active:scale-95 shrink-0"
          >
            <span>START A PROJECT</span>
            <span className="text-black font-black text-[10px]">■</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="md:hidden p-2 rounded text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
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

