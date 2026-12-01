/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { gsap } from '../utils/gsap';

interface FooterProps {
  onNavClick: (targetId: string) => void;
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, onBookClick }) => {
  const footerRef = useRef<HTMLElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.footer-title-inner',
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: footer,
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.footer-col',
          { y: 36, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.footer-directory',
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, footerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#2C2A26] text-[#F5F2EB] border-t border-[#44403C] overflow-hidden">
      {/* Top Banner CTA */}
      <div className="border-b border-[#44403C] py-20 px-6 md:px-10 lg:px-14">
        <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#A8A29E] block mb-2">
              Private Consultation
            </span>
            <h3 className="text-3xl md:text-5xl font-serif text-[#F5F2EB] font-normal leading-tight overflow-hidden pb-1">
              <span className="footer-title-inner block">Begin your journey with clarity.</span>
            </h3>
          </div>

          <button
            onClick={onBookClick}
            className="px-8 py-4 bg-[#F5F2EB] hover:bg-white text-[#2C2A26] text-xs font-medium uppercase tracking-widest whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-2"
          >
            <span>Schedule Consultation</span>
            <ArrowUpRight className="w-4 h-4 text-[#8B734B]" />
          </button>
        </div>
      </div>

      {/* Main Directory Grid */}
      <div className="footer-directory w-full px-6 md:px-10 lg:px-14 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
        {/* Col 1 */}
        <div className="footer-col space-y-3 will-change-transform">
          <span className="text-lg font-serif tracking-widest uppercase block text-[#F5F2EB]">
            LEVEL<span className="font-light text-[#A8A29E] ml-1">FLIGHT</span>
          </span>
          <p className="text-[#A8A29E] font-light leading-relaxed">
            Consular document auditing and international travel advisory.
          </p>
        </div>

        {/* Col 2 */}
        <div className="footer-col space-y-3 will-change-transform">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] block">
            Navigation
          </span>
          <ul className="space-y-2 text-[#F5F2EB] font-light">
            <li>
              <button onClick={() => onNavClick('destinations')} className="hover:text-[#D6D1C7] transition-colors">
                Destinations
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('services')} className="hover:text-[#D6D1C7] transition-colors">
                Services
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('how-it-works')} className="hover:text-[#D6D1C7] transition-colors">
                Protocol
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('about')} className="hover:text-[#D6D1C7] transition-colors">
                About
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('offices')} className="hover:text-[#D6D1C7] transition-colors">
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Advisory Desks */}
        <div className="footer-col space-y-3 will-change-transform">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] block">
            Advisory Desks
          </span>
          <ul className="space-y-2 text-[#A8A29E] font-light">
            <li className="text-[#F5F2EB]">Private Video Advisory</li>
            <li className="text-[#F5F2EB]">Consular File Audit</li>
            <li className="text-[#F5F2EB]">Executive Mobility</li>
          </ul>
        </div>

        {/* Col 4: Contact */}
        <div className="footer-col space-y-3 will-change-transform">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A8A29E] block">
            Contact
          </span>
          <div className="space-y-1.5 text-[#A8A29E] font-mono">
            <a href="mailto:contact@levelup-ecosystem.com" className="text-sm text-[#F5F2EB] hover:underline block">
              contact@levelup-ecosystem.com
            </a>
            <p className="text-[11px] font-sans text-[#78716C]">
              Mon – Fri · 09:00 – 18:00 EST
            </p>
          </div>
        </div>
      </div>

      {/* Clean Bottom Bar */}
      <div className="border-t border-[#44403C] py-6 px-6 md:px-10 lg:px-14 text-[11px] text-[#A8A29E] font-light">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} LevelFlight. Independent travel & consular advisory. ·{' '}
            <a href="https://levelup-ecosystem.com/?ref=site" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[#F5F2EB] transition-colors">
              <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}><path fill="currentColor" d="M12 2l2.9 6.9L22 12l-7.1 3.1L12 22l-2.9-6.9L2 12l7.1-3.1z" /></svg>
              Made with LevelUp
            </a>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#F5F2EB] transition-colors uppercase font-mono tracking-widest shrink-0"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
