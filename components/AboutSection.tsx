/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import passportAdvisoryImg from '../src/assets/images/about_passport_advisory_1796037630733.jpg';
import loungeTerminalImg from '../src/assets/images/hero_private_terminal_1796036907457.jpg';
import { gsap, ScrollTrigger } from '../utils/gsap';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const passportFrameRef = useRef<HTMLDivElement>(null);
  const passportImgRef = useRef<HTMLImageElement>(null);
  const terminalFrameRef = useRef<HTMLDivElement>(null);
  const terminalImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.about-title-inner',
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.15,
            stagger: 0.12,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.about-right-copy',
          { y: 36, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.about-right-col',
              start: 'top 88%',
              once: true,
            },
          }
        );

        // Luxury curtain wipe + zoom-settle on Passport Advisory image
        if (passportFrameRef.current) {
          gsap.fromTo(
            passportFrameRef.current,
            { clipPath: 'inset(0% 0% 24% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.35,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: passportFrameRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }

        if (passportImgRef.current) {
          gsap.fromTo(
            passportImgRef.current,
            { scale: 1.24 },
            {
              scale: 1.04,
              duration: 1.5,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: passportFrameRef.current,
                start: 'top 88%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            passportImgRef.current,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: passportFrameRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        // Curtain wipe + parallax on Private Aviation Lounge block
        if (terminalFrameRef.current) {
          gsap.fromTo(
            terminalFrameRef.current,
            { clipPath: 'inset(0% 18% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.35,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: '.about-rigor-block',
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        if (terminalImgRef.current) {
          gsap.fromTo(
            terminalImgRef.current,
            { scale: 1.22, yPercent: -6 },
            {
              scale: 1.02,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: '.about-rigor-block',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        gsap.fromTo(
          '.rigor-title-inner',
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.15,
            stagger: 0.12,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.about-rigor-block',
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#EBE7DE] border-t border-[#D6D1C7] overflow-hidden"
    >
      {/* Asymmetric Story Layout */}
      <div className="py-24 md:py-36 px-6 md:px-10 lg:px-14 w-full flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-20">
        <div className="lg:w-5/12">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block mb-3">
            Our Approach
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-[1.05] font-normal">
            <span className="block overflow-hidden pb-1">
              <span className="about-title-inner block">Precision before</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="about-title-inner block">every flight.</span>
            </span>
          </h2>
        </div>

        <div className="about-right-col lg:w-7/12 max-w-3xl lg:ml-auto">
          <p className="about-right-copy text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            A single missing document can delay months of travel planning. LevelFlight audits every passport, itinerary, and consular file one-on-one before submission.
          </p>

          <div
            ref={passportFrameRef}
            className="about-image-frame relative w-full h-[360px] md:h-[460px] overflow-hidden bg-[#D6D1C7]"
          >
            <img
              ref={passportImgRef}
              src={passportAdvisoryImg}
              alt="Passport, boarding pass, and consular itinerary dossier"
              referrerPolicy="no-referrer"
              onLoad={() => ScrollTrigger.refresh()}
              className="w-full h-full object-cover will-change-transform"
            />
          </div>
          <div className="flex items-center justify-between mt-3 text-xs font-mono uppercase tracking-widest text-[#78716C]">
            <span>Passport & Dossier Audit</span>
            <span>Pre-Departure Verification</span>
          </div>
        </div>
      </div>

      {/* Dual Full-bleed Philosophy Block */}
      <div className="about-rigor-block grid grid-cols-1 lg:grid-cols-2 min-h-[58vh] border-t border-[#D6D1C7]">
        <div
          ref={terminalFrameRef}
          className="relative min-h-[340px] lg:min-h-full overflow-hidden bg-[#24221E]"
        >
          <img
            ref={terminalImgRef}
            src={loungeTerminalImg}
            alt="Private aviation departure lounge and aircraft on tarmac"
            referrerPolicy="no-referrer"
            onLoad={() => ScrollTrigger.refresh()}
            className="w-full h-full object-cover will-change-transform"
          />
        </div>

        <div className="about-rigor-copy flex flex-col justify-center p-10 md:p-16 lg:p-24 bg-[#D6D1C7]">
          <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#5D5A53] mb-4">
            Consular Alignment
          </span>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 text-[#2C2A26] leading-tight font-normal">
            <span className="block overflow-hidden pb-1">
              <span className="rigor-title-inner block">Zero guesswork,</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="rigor-title-inner block">full compliance.</span>
            </span>
          </h3>
          <p className="text-base text-[#5D5A53] font-light leading-relaxed max-w-md">
            Every financial record, sponsor letter, and flight schedule is verified against official embassy requirements.
          </p>
        </div>
      </div>
    </section>
  );
};
