/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Destination } from '../types';
import { DESTINATIONS } from '../constants';
import { DestinationPlate } from './DestinationPlate';
import { gsap, ScrollTrigger } from '../utils/gsap';

interface DestinationsSectionProps {
  onSelectDestination: (destination: Destination) => void;
  onBookForDestination: (destName: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectDestination,
}) => {
  const [activeRegion, setActiveRegion] = useState('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);

  const regions = ['All', 'Europe', 'Asia', 'North America', 'Middle East', 'Oceania'];

  const filteredDestinations = useMemo(() => {
    if (activeRegion === 'All') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.region === activeRegion);
  }, [activeRegion]);

  // Masked header & corner reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.dest-title-inner',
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
          '.dest-header-right',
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
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Architectural curtain unveil + inner zoom settle + staggered scroll parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.dest-card');

        cards.forEach((card, index) => {
          const curtain = card.querySelector<HTMLElement>('.dest-curtain');
          const media = card.querySelector<HTMLElement>('.dest-parallax-media');
          const meta = card.querySelector<HTMLElement>('.dest-meta');

          // Card elevation lift
          gsap.fromTo(
            card,
            { y: 64 },
            {
              y: 0,
              duration: 1.15,
              delay: (index % 3) * 0.09,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true,
              },
            }
          );

          // Curtain clip-path wipe (image stays visible while unrolling smoothly)
          if (curtain) {
            gsap.fromTo(
              curtain,
              { clipPath: 'inset(18% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.25,
                delay: (index % 3) * 0.09,
                ease: 'expo.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              }
            );
          }

          // Dramatic zoom-settle + continuous scroll parallax on image
          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.22 },
              {
                scale: 1.04,
                duration: 1.4,
                delay: (index % 3) * 0.09,
                ease: 'expo.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              }
            );

            gsap.fromTo(
              media,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.75,
                },
              }
            );
          }

          // Subtle metadata reveal
          if (meta) {
            gsap.fromTo(
              meta,
              { y: 18, opacity: 0.15 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                delay: (index % 3) * 0.09 + 0.15,
                ease: 'expo.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              }
            );
          }
        });

        // Subtle differential vertical parallax on middle column on desktop
        mm.add('(min-width: 1024px)', () => {
          cards.forEach((card, index) => {
            if (index % 3 === 1) {
              gsap.fromTo(
                card,
                { yPercent: 4 },
                {
                  yPercent: -5,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: '.dest-grid',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.9,
                  },
                }
              );
            }
          });
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [filteredDestinations]);

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="py-24 md:py-36 px-6 md:px-10 lg:px-14 bg-[#F5F2EB] overflow-hidden"
    >
      <div className="w-full">
        {/* Corner-Aligned Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-16 border-b border-[#D6D1C7]">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block">
              Destinations
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-[1.05] font-normal overflow-hidden pb-1">
              <span className="dest-title-inner block">Global Advisory</span>
            </h2>
          </div>

          <div className="dest-header-right lg:text-right flex flex-col lg:items-end space-y-5 max-w-2xl">
            <p className="text-[#5D5A53] font-light text-sm md:text-base">
              Visa checklists and entry compliance for key destinations.
            </p>

            {/* Interactive Region Filter Bar */}
            <div className="flex flex-wrap lg:justify-end gap-6">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setActiveRegion(reg)}
                  className={`text-xs uppercase tracking-widest pb-1.5 border-b transition-all duration-200 whitespace-nowrap shrink-0 ${
                    activeRegion === reg
                      ? 'border-[#2C2A26] text-[#2C2A26] font-medium'
                      : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Edge-to-Edge Editorial Grid */}
        <div className="dest-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredDestinations.map((destination, index) => {
            const showImage = Boolean(destination.imageUrl) && !failedImages[destination.id];
            return (
              <div
                key={destination.id}
                className="dest-card group flex flex-col gap-4 cursor-pointer will-change-transform"
                onClick={() => onSelectDestination(destination)}
              >
                {/* Aspect 4:5 curtain container */}
                <div className="dest-curtain relative w-full aspect-[4/5] overflow-hidden bg-[#EBE7DE]">
                  {showImage ? (
                    <img
                      src={destination.imageUrl}
                      alt={destination.name}
                      referrerPolicy="no-referrer"
                      onLoad={() => ScrollTrigger.refresh()}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [destination.id]: true }))
                      }
                      className="dest-parallax-media w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                    />
                  ) : (
                    <div className="dest-parallax-media w-full h-full will-change-transform">
                      <DestinationPlate
                        id={destination.id}
                        name={destination.name}
                        region={destination.region}
                        country={destination.country}
                      />
                    </div>
                  )}

                  {/* Top-Left Index & Top-Right Priority Tag */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="text-[11px] font-mono text-[#FAF8F5] bg-[#1C1917]/75 backdrop-blur-sm px-2.5 py-1">
                      0{index + 1}
                    </span>
                    {destination.isPopular && (
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#2C2A26] bg-[#FAF8F5]/95 px-2.5 py-1">
                        Priority
                      </span>
                    )}
                  </div>

                  {/* Bottom-Right Corner Action Reveal on Hover */}
                  <div className="absolute inset-0 bg-[#1C1917]/0 group-hover:bg-[#1C1917]/20 transition-colors duration-300 flex items-end justify-end p-4">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <span className="bg-[#FAF8F5] text-[#2C2A26] px-4 py-2.5 text-[11px] uppercase tracking-widest font-medium inline-flex items-center gap-1.5 shadow-sm">
                        <span>View Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#8B734B]" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner-Aligned Editorial Metadata */}
                <div className="dest-meta flex items-start justify-between gap-4 pt-1">
                  <div>
                    <h3 className="text-2xl font-serif font-normal text-[#2C2A26] mb-0.5 group-hover:text-[#8B734B] transition-colors">
                      {destination.name}
                    </h3>
                    <p className="text-xs font-light text-[#5D5A53]">
                      {destination.region} · {destination.tagline}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#8B734B] text-right shrink-0 pt-1">
                    {destination.advisoryFee}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
