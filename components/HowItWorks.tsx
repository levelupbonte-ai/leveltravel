/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../utils/gsap';

interface HowItWorksProps {
  onBookClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onBookClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: '01',
      title: 'Explore',
      subtitle: 'Entry Criteria',
      description: 'Select your destination and check required visa documents.',
    },
    {
      number: '02',
      title: 'Book',
      subtitle: 'Pick a Time',
      description: 'Choose your advisory desk and reserve a consultation slot.',
    },
    {
      number: '03',
      title: 'Audit',
      subtitle: 'Video Review',
      description: 'Review your passport and supporting dossier live with an advisor.',
    },
    {
      number: '04',
      title: 'Depart',
      subtitle: 'Ready File',
      description: 'Receive your verified checklist and consular submission timeline.',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.protocol-title-inner',
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 1.15,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.protocol-header-right',
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '.protocol-steps',
                start: 'top 88%',
                end: 'bottom 55%',
                scrub: 0.6,
              },
            }
          );
        }

        gsap.fromTo(
          '.protocol-step',
          { y: 68, scale: 0.96, opacity: 0.15 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.1,
            stagger: 0.12,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.protocol-steps',
              start: 'top 88%',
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
      id="how-it-works"
      className="py-24 md:py-36 px-6 md:px-10 lg:px-14 bg-[#F5F2EB] border-t border-[#D6D1C7] overflow-hidden"
    >
      <div className="w-full">
        {/* Corner-Aligned Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 border-b border-[#D6D1C7]">
          <div className="lg:w-1/2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block mb-3">
              The Protocol
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-[1.05] font-normal overflow-hidden pb-1">
              <span className="protocol-title-inner block">Four Steps to Departure</span>
            </h2>
          </div>
          <div className="protocol-header-right lg:w-1/2 max-w-xl lg:text-right">
            <p className="text-sm md:text-base text-[#5D5A53] font-light leading-relaxed">
              Clear milestones from initial review to verified departure readiness.
            </p>
          </div>
        </div>

        {/* Scroll-Scrubbed Progress Timeline Rule */}
        <div className="relative h-[2px] w-full bg-[#D6D1C7]/60 mb-12 overflow-hidden">
          <div
            ref={progressLineRef}
            className="absolute inset-y-0 left-0 right-0 bg-[#8B734B] origin-left"
          />
        </div>

        {/* 4 Steps Row */}
        <div className="protocol-steps grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="protocol-step p-8 bg-[#FAF8F5] border border-[#D6D1C7]/70 flex flex-col justify-between min-h-[240px] will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl font-serif text-[#A8A29E] font-light">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8B734B]">
                    {step.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-[#2C2A26] font-normal mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-[#5D5A53] font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-[#D6D1C7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <h3 className="text-2xl font-serif text-[#2C2A26] font-normal">
            Ready to prepare your next departure?
          </h3>
          <button
            onClick={onBookClick}
            className="py-4 px-8 bg-[#2C2A26] hover:bg-[#1C1917] text-[#FAF8F5] uppercase tracking-widest text-xs font-medium whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-2"
          >
            <span>Schedule Consultation</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A66B]" />
          </button>
        </div>
      </div>
    </section>
  );
};
