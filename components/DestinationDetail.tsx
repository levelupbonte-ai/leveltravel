/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Destination } from '../types';
import { DestinationPlate } from './DestinationPlate';
import { gsap } from '../utils/gsap';

interface DestinationDetailProps {
  destination: Destination;
  onBack: () => void;
  onBookAppointment: (destName: string) => void;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({
  destination,
  onBack,
  onBookAppointment,
}) => {
  const [activeImage, setActiveImage] = useState<string>(destination.imageUrl);
  const [imageError, setImageError] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveImage(destination.imageUrl);
    setImageError(false);
  }, [destination]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.detail-curtain',
          { clipPath: 'inset(14% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'expo.out',
          }
        );
        gsap.fromTo(
          '.detail-media-img',
          { scale: 1.16 },
          { scale: 1.0, duration: 1.35, ease: 'expo.out' }
        );
        gsap.fromTo(
          '.detail-content',
          { y: 36, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            delay: 0.1,
            ease: 'expo.out',
          }
        );
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [destination.id]);

  const showImage = Boolean(activeImage) && !imageError;

  return (
    <div ref={containerRef} className="pt-28 min-h-screen bg-[#F5F2EB]">
      <div className="w-full px-6 md:px-10 lg:px-14 pb-24">
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-12"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Destinations
        </button>

        {/* Two-Column Edge Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Gallery / Architectural Plate */}
          <div className="detail-media lg:col-span-6 flex flex-col gap-6">
            <div className="detail-curtain w-full aspect-[4/5] bg-[#EBE7DE] overflow-hidden">
              {showImage ? (
                <img
                  src={activeImage}
                  alt={destination.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="detail-media-img w-full h-full object-cover will-change-transform"
                />
              ) : (
                <DestinationPlate
                  id={destination.id}
                  name={destination.name}
                  region={destination.region}
                  country={destination.country}
                />
              )}
            </div>

            {destination.gallery && destination.gallery.length > 1 && (
              <div className="flex gap-4">
                {destination.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImage(img);
                      setImageError(false);
                    }}
                    className={`w-24 aspect-[4/5] bg-[#EBE7DE] overflow-hidden border transition-all ${
                      activeImage === img
                        ? 'border-[#2C2A26] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Editorial Dossier Details */}
          <div className="detail-content lg:col-span-6 flex flex-col max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] mb-3">
              {destination.region} · {destination.country}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-[#2C2A26] mb-3 font-normal">
              {destination.name}
            </h1>
            <span className="text-sm font-mono text-[#8B734B] uppercase tracking-wider mb-8 block">
              {destination.advisoryFee}
            </span>

            <p className="text-[#5D5A53] leading-relaxed font-light text-base md:text-lg mb-8 border-b border-[#D6D1C7] pb-8">
              {destination.overview}
            </p>

            {/* Supported Visa Categories */}
            <div className="mb-8 border-b border-[#D6D1C7] pb-8">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-4">
                Supported Visa Streams
              </h2>
              <ul className="space-y-3">
                {destination.visaTypes.map((type, idx) => (
                  <li key={idx} className="text-sm text-[#2C2A26] font-light flex items-center gap-3">
                    <span className="text-[#8B734B] font-mono">—</span>
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Document Checklist */}
            <div className="mb-10 border-b border-[#D6D1C7] pb-8">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716C] mb-4">
                Required Dossier Checklist
              </h2>
              <ul className="space-y-3">
                {destination.documentChecklist.map((doc, idx) => (
                  <li key={idx} className="text-xs text-[#5D5A53] font-light leading-relaxed flex items-start gap-3">
                    <span className="text-[#8B734B] font-mono shrink-0">·</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Book CTA */}
            <div>
              <button
                onClick={() => onBookAppointment(destination.name)}
                className="w-full py-5 bg-[#2C2A26] hover:bg-[#1C1917] text-[#FAF8F5] uppercase tracking-widest text-xs font-medium transition-colors"
              >
                Schedule Consultation for {destination.name}
              </button>
              <p className="text-[11px] text-center text-[#A8A29E] font-mono mt-3">
                Private video advisory session or digital file audit
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
