import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface NavbarProps {
  onOpenAdmin: () => void;
  onBookConsultation: () => void;
}

export function Navbar({ onOpenAdmin, onBookConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const solidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200'
          : 'bg-gradient-to-b from-[#061529]/70 to-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('home');
          }}
          className={`inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] ${
            solidHeader ? 'text-[#0B2545]' : 'text-white'
          }`}
        >
          <BrandMark className="w-7 h-5 shrink-0" />
          <span>Aarjay Homes</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors ${
            solidHeader ? 'text-slate-600' : 'text-white/90'
          }`}
        >
          {[
            { label: 'Home', id: 'home' },
            { label: 'About Us', id: 'about' },
            { label: 'Projects', id: 'projects' },
            { label: 'Contact Us', id: 'contact' },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick(link.id);
              }}
              className={`hover:underline underline-offset-8 decoration-2 transition-colors whitespace-nowrap shrink-0 ${
                solidHeader
                  ? 'hover:text-[#0B2545] decoration-[#1E40AF]'
                  : 'hover:text-white decoration-blue-300'
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`hover:underline underline-offset-8 decoration-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              solidHeader
                ? 'hover:text-[#0B2545] decoration-[#1E40AF]'
                : 'hover:text-white decoration-blue-300'
            }`}
          >
            Admin
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookConsultation}
            className={`px-5 py-2.5 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
              solidHeader
                ? 'text-white bg-[#0B2545] hover:bg-[#1E40AF]'
                : 'text-[#0B2545] bg-white hover:bg-blue-50'
            }`}
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md transition-colors cursor-pointer ${
            solidHeader ? 'text-[#0B2545] hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1 shadow-lg"
          >
            {[
              { label: 'Home', id: 'home' },
              { label: 'About Us', id: 'about' },
              { label: 'Projects', id: 'projects' },
              { label: 'Contact Us', id: 'contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.id);
                }}
                className="block py-2.5 text-base font-medium text-slate-700 hover:text-[#0B2545]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="block w-full text-left py-2.5 text-base font-medium text-slate-700 hover:text-[#0B2545] cursor-pointer"
            >
              Admin Panel
            </button>
            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookConsultation();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#1E40AF] rounded-md transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
