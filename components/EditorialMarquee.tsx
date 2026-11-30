/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { gsap } from '../utils/gsap';

export const EditorialMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const items = [
    'Japan',
    'France & Schengen',
    'United Kingdom',
    'Canada',
    'United Arab Emirates',
    'Australia',
    'Consular Audits',
    'Private Video Advisory',
  ];

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-[#1E1C19] text-[#EAE5D9] border-y border-[#383530] py-5 select-none"
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        className="flex items-center gap-10 whitespace-nowrap will-change-transform px-6"
      >
        {[...items, ...items].map((label, idx) => (
          <div key={idx} className="flex items-center gap-10 shrink-0">
            <span className="text-sm md:text-base font-serif italic tracking-wide text-[#FAF8F5]/90">
              {label}
            </span>
            <span className="text-[10px] font-mono text-[#C6A66B]">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
