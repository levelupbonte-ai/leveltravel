/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import heroAviationImg from '../src/assets/images/hero_aviation_horizon_1796037629439.jpg';
import { gsap, attachMagneticPull } from '../utils/gsap';

interface HeroProps {
  onBookAppointment: () => void;
  onExploreDestinations: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onBookAppointment,
  onExploreDestinations,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgFrameRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const bookBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        // Luxury architectural curtain reveal & zoom-settle on Hero image
        tl.fromTo(
          bgFrameRef.current,
          { clipPath: 'inset(6% 4% 6% 4%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45, ease: 'expo.inOut' }
        )
          .fromTo(
            bgImageRef.current,
            { scale: 1.2 },
            { scale: 1.0, duration: 1.75, ease: 'expo.out' },
            0
          )
          // Masked headline lines slide out of overflow wrappers
          .fromTo(
            '.hero-line-inner',
            { yPercent: 115 },
            { yPercent: 0, duration: 1.2, stagger: 0.14 },
            0.3
          )
          // Top corners glide in
          .fromTo(
            [topLeftRef.current, topRightRef.current],
            { y: -16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
            0.45
          )
          // Bottom-right corner proposition & CTAs
          .fromTo(
            bottomRightRef.current,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0 },
            0.5
          );

        // Continuous scroll-linked depth parallax across Hero
        gsap.to(bgImageRef.current, {
          scale: 1.14,
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        gsap.to(bottomLeftRef.current, {
          y: -64,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        gsap.to(bottomRightRef.current, {
          y: -44,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    const detachMagnetic = attachMagneticPull(bookBtnRef.current, 0.2);

    return () => {
      ctx.revert();
      mm.revert();
      detachMagnetic();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-[#181613]"
    >
      {/* Full-bleed image container with curtain clip-path */}
      <div
        ref={bgFrameRef}
        className="absolute inset-0 w-full h-full bg-[#24211D] overflow-hidden"
      >
        <img
          ref={bgImageRef}
          src={heroAviationImg}
          alt="International airport departure gates and aircraft at sunset"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.80] contrast-[1.06] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/20 to-[#141210]/60" />
      </div>

      {/* 4-Corner Editorial Frame */}
      <div className="relative z-10 w-full h-full px-6 md:px-10 lg:px-14 pt-28 pb-10 md:pb-12 flex flex-col justify-between">
        {/* Top Corners */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div ref={topLeftRef} className="text-left">
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#EAE5D9]/90">
              International Travel & Visa Advisory
            </p>
          </div>

          <div
            ref={topRightRef}
            className="text-left sm:text-right text-[11px] font-mono tracking-wider text-[#EAE5D9]/85"
          >
            contact@levelup-ecosystem.com
          </div>
        </div>

        {/* Bottom Corners */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Bottom-Left Masked Monumental Headline */}
          <div ref={bottomLeftRef} className="max-w-3xl text-left">
            <h1 className="text-5xl sm:text-7xl lg:text-[5.75rem] font-serif font-normal text-[#FAF8F5] tracking-tight leading-[0.98] [text-wrap:balance]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">Travel,</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block italic font-light text-[#EAE5D9]">
                  prepared with precision.
                </span>
              </span>
            </h1>
          </div>

          {/* Bottom-Right Statement & Actions */}
          <div
            ref={bottomRightRef}
            className="max-w-sm lg:text-right flex flex-col lg:items-end space-y-5"
          >
            <p className="text-sm sm:text-base text-[#FAF8F5]/90 font-light leading-relaxed">
              Private visa file audits and 1-on-1 travel consultations.
            </p>

            <div className="flex flex-col sm:flex-row lg:justify-end gap-3 w-full sm:w-auto">
              <button
                ref={bookBtnRef}
                onClick={onBookAppointment}
                className="px-7 py-4 bg-[#FAF8F5] hover:bg-white text-[#2C2A26] font-medium text-xs tracking-widest uppercase whitespace-nowrap shrink-0 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-4 h-4 text-[#8B734B]" />
              </button>

              <button
                onClick={onExploreDestinations}
                className="px-7 py-4 bg-transparent hover:bg-white/10 text-[#FAF8F5] border border-white/45 font-medium text-xs tracking-widest uppercase whitespace-nowrap shrink-0 transition-colors duration-200 backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <span>Destinations</span>
                <ArrowDownRight className="w-4 h-4 text-[#FAF8F5]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
