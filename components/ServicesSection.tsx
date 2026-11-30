/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../constants';
import { gsap } from '../utils/gsap';

interface ServicesSectionProps {
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onBookService }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.services-title-inner',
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
          '.services-header-right',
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

        gsap.fromTo(
          '.service-card',
          { y: 72, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.14,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.services-grid',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.service-rule',
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 1.15,
            stagger: 0.14,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.services-grid',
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
      id="services"
      className="bg-[#EBE7DE] py-24 md:py-36 px-6 md:px-10 lg:px-14 border-t border-[#D6D1C7] overflow-hidden"
    >
      <div className="w-full">
        {/* Corner-Aligned Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-16 border-b border-[#D6D1C7]">
          <div className="lg:w-1/2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block mb-3">
              Services
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-[1.05] font-normal overflow-hidden pb-1">
              <span className="services-title-inner block">Visa & Travel Advisory</span>
            </h2>
          </div>
          <div className="services-header-right lg:w-1/2 max-w-xl lg:text-right">
            <p className="text-sm md:text-base text-[#5D5A53] font-light leading-relaxed">
              Targeted file audits and consular preparation without ambiguity.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="service-card bg-[#F5F2EB] p-8 md:p-10 flex flex-col justify-between border border-[#D6D1C7]/80 transition-colors duration-300 hover:border-[#2C2A26] will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#A8A29E] pb-4 mb-2">
                  <span className="text-[#8B734B]">0{index + 1}</span>
                  <span>{service.duration}</span>
                </div>
                <div className="service-rule h-[1px] w-full bg-[#D6D1C7] mb-6" />

                <h3 className="text-2xl font-serif text-[#2C2A26] font-normal mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-mono text-[#8B734B] uppercase tracking-wider mb-4">
                  {service.subtitle}
                </p>
                <p className="text-sm text-[#5D5A53] font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#5D5A53] font-light mb-8">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#8B734B]">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#D6D1C7] flex items-center justify-between">
                <button
                  onClick={() => onBookService(service.title)}
                  className="text-xs font-medium uppercase tracking-widest text-[#2C2A26] hover:text-[#8B734B] transition-colors inline-flex items-center gap-2 group"
                >
                  <span>Book Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <span className="text-[10px] font-mono text-[#A8A29E] uppercase">
                  {service.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
