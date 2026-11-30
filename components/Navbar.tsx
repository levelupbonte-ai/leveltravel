/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewState } from '../types';
import { gsap, attachMagneticPull } from '../utils/gsap';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onBookClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.nav-entrance',
          { y: -14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    }, headerRef);

    const detachMagnetic = attachMagneticPull(ctaRef.current, 0.22);

    return () => {
      ctx.revert();
      mm.revert();
      detachMagnetic();
    };
  }, []);

  useEffect(() => {
    const bar = progressBarRef.current;
    const header = headerRef.current;
    if (!bar || !header) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          }
        );
      });
    }, headerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [currentView.type]);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    if (currentView.type !== 'home') {
      onNavigate({ type: 'home' });
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = () => {
    setIsMobileMenuOpen(false);
    if (currentView.type !== 'home') {
      onNavigate({ type: 'home' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const solidHeader = isScrolled || currentView.type !== 'home';

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#D6D1C7]/80 py-3.5'
          : 'bg-gradient-to-b from-[#1A1815]/65 to-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="w-full px-6 md:px-10 lg:px-14 flex items-center justify-between gap-8">
        {/* Top-Left Corner Wordmark */}
        <button
          onClick={handleLogoClick}
          className={`nav-entrance text-left text-lg font-serif tracking-[0.22em] font-normal whitespace-nowrap shrink-0 transition-colors focus:outline-none ${
            solidHeader ? 'text-[#2C2A26]' : 'text-[#FAF8F5]'
          }`}
        >
          LEVEL<span className="font-light opacity-75">FLIGHT</span>
        </button>

        {/* Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-medium tracking-widest uppercase">
          {[
            { id: 'destinations', label: 'Destinations' },
            { id: 'services', label: 'Services' },
            { id: 'how-it-works', label: 'Protocol' },
            { id: 'about', label: 'About' },
            { id: 'offices', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`nav-entrance relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 ${
                solidHeader
                  ? 'text-[#2C2A26] hover:text-[#8B734B] after:bg-[#8B734B]'
                  : 'text-[#FAF8F5]/90 hover:text-[#FAF8F5] after:bg-[#FAF8F5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Top-Right Corner Magnetic CTA */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            ref={ctaRef}
            onClick={onBookClick}
            className={`nav-entrance px-5 py-2.5 text-xs font-medium uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors duration-200 ${
              solidHeader
                ? 'bg-[#2C2A26] hover:bg-[#1C1917] text-[#FAF8F5]'
                : 'border border-[#FAF8F5]/75 hover:bg-[#FAF8F5] text-[#FAF8F5] hover:text-[#2C2A26]'
            }`}
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <button
            onClick={onBookClick}
            className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
              solidHeader
                ? 'bg-[#2C2A26] text-[#FAF8F5]'
                : 'border border-[#FAF8F5]/80 text-[#FAF8F5]'
            }`}
          >
            Book
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 transition-colors ${
              solidHeader ? 'text-[#2C2A26]' : 'text-[#FAF8F5]'
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A66B] origin-left scale-x-0 pointer-events-none"
      />

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] text-[#2C2A26] border-t border-[#D6D1C7] px-6 py-6 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-3 text-sm font-medium">
            {[
              { id: 'destinations', label: 'Destinations' },
              { id: 'services', label: 'Services' },
              { id: 'how-it-works', label: 'Protocol' },
              { id: 'about', label: 'About' },
              { id: 'offices', label: 'Contact' },
              { id: 'faq', label: 'FAQ' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left py-2 hover:text-[#8B734B] transition-colors border-b border-[#E6E1D6]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBookClick();
            }}
            className="w-full py-3.5 bg-[#2C2A26] hover:bg-[#1C1917] text-[#FAF8F5] text-xs font-medium uppercase tracking-widest transition-colors"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
};
