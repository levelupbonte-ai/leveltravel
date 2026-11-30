/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Video, Shield, Clock, ArrowRight } from 'lucide-react';
import { AGENCY_OFFICES } from '../constants';
import { gsap } from '../utils/gsap';

interface OfficesAndContactProps {
  onBookOffice: (officeId: string) => void;
}

export const OfficesAndContact: React.FC<OfficesAndContactProps> = ({ onBookOffice }) => {
  const [selectedOffice, setSelectedOffice] = useState(AGENCY_OFFICES[0]);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@levelup-ecosystem.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.contact-title-inner',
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
          '.contact-header-right',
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
          '.contact-panel-left',
          { y: 56, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.contact-panels',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.contact-panel-right',
          { y: 56, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            delay: 0.14,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.contact-panels',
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
      id="offices"
      className="py-24 md:py-36 px-6 md:px-10 lg:px-14 bg-[#F5F2EB] border-t border-[#D6D1C7] overflow-hidden"
    >
      <div className="w-full">
        {/* Corner-Aligned Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-[#D6D1C7]">
          <div className="lg:w-1/2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block mb-3">
              Advisory & Contact
            </span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-[1.05] font-normal overflow-hidden pb-1">
              <span className="contact-title-inner block">Direct Desks</span>
            </h2>
          </div>
          <div className="contact-header-right lg:w-1/2 max-w-xl lg:text-right">
            <p className="text-sm md:text-base text-[#5D5A53] font-light leading-relaxed">
              Private video consultations and direct email advisory.
            </p>
          </div>
        </div>

        {/* Advisory Desk Selector Tabs */}
        <div className="flex flex-wrap gap-8 pb-4 mb-10 border-b border-[#D6D1C7]">
          {AGENCY_OFFICES.map((desk) => (
            <button
              key={desk.id}
              onClick={() => setSelectedOffice(desk)}
              className={`text-xs md:text-sm uppercase tracking-widest pb-3 border-b-2 transition-all duration-200 whitespace-nowrap shrink-0 ${
                selectedOffice.id === desk.id
                  ? 'border-[#2C2A26] text-[#2C2A26] font-medium'
                  : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
              }`}
            >
              {desk.name}
            </button>
          ))}
        </div>

        {/* Selected Desk Details & Direct Contact Card */}
        <div className="contact-panels grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Desk Details */}
          <div className="contact-panel-left lg:col-span-7 bg-[#FAF8F5] p-8 md:p-12 border border-[#D6D1C7]/70 flex flex-col justify-between space-y-8 will-change-transform">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#8B734B] block mb-2">
                  Advisory Channel
                </span>
                <h3 className="text-3xl font-serif text-[#2C2A26] font-normal">
                  {selectedOffice.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs pt-6 border-t border-[#E6E1D6]">
                <div className="space-y-1">
                  <span className="font-mono uppercase text-[#A8A29E] block text-[10px]">
                    Format
                  </span>
                  <p className="text-[#2C2A26] text-sm font-medium">
                    {selectedOffice.address}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-mono uppercase text-[#A8A29E] block text-[10px]">
                    Hours
                  </span>
                  <p className="text-[#2C2A26] font-mono text-xs">
                    {selectedOffice.hours}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-mono uppercase text-[#A8A29E] block text-[10px]">
                    Email
                  </span>
                  <p className="text-[#2C2A26] font-mono text-sm">
                    {selectedOffice.email}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="font-mono uppercase text-[#A8A29E] block text-[10px]">
                    Response Time
                  </span>
                  <p className="text-[#2C2A26] font-mono text-xs">
                    Under 24 business hours
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6E1D6] space-y-1.5">
                {selectedOffice.advisors.map((adv, idx) => (
                  <div key={idx} className="text-xs text-[#2C2A26] font-light flex items-center gap-2.5">
                    <span className="text-[#8B734B] font-mono">—</span>
                    <span>{adv}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6E1D6]">
              <button
                onClick={() => onBookOffice(selectedOffice.id)}
                className="w-full sm:w-auto px-8 py-4 bg-[#2C2A26] hover:bg-[#1C1917] text-[#FAF8F5] uppercase tracking-widest text-xs font-medium whitespace-nowrap shrink-0 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Direct Communication Card */}
          <div className="contact-panel-right lg:col-span-5 bg-[#EBE7DE] p-8 md:p-12 border border-[#D6D1C7] flex flex-col justify-between space-y-6 will-change-transform">
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#78716C] block mb-2">
                  Direct Inquiries
                </span>
                <h4 className="text-2xl md:text-3xl font-serif text-[#2C2A26] font-normal">
                  Contact an Advisor
                </h4>
              </div>

              <div className="p-5 bg-[#FAF8F5] border border-[#D6D1C7] space-y-3">
                <a
                  href="mailto:contact@levelup-ecosystem.com"
                  className="font-mono text-sm text-[#2C2A26] hover:text-[#8B734B] font-medium block break-all transition-colors"
                >
                  contact@levelup-ecosystem.com
                </a>
                <div className="flex items-center justify-between pt-2 border-t border-[#E6E1D6] text-[11px] text-[#78716C]">
                  <span>levelup-ecosystem.com</span>
                  <button
                    onClick={handleCopyEmail}
                    className="text-[#2C2A26] hover:underline font-mono text-[10px] uppercase tracking-wider"
                  >
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="space-y-2 pt-1 text-xs text-[#5D5A53] font-light">
                <div className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-[#8B734B] shrink-0" />
                  <span>Confidential handling of all records</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#8B734B] shrink-0" />
                  <span>Guaranteed 1-on-1 advisor slot</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Video className="w-4 h-4 text-[#8B734B] shrink-0" />
                  <span>Encrypted video link sent on confirmation</span>
                </div>
              </div>
            </div>

            <a
              href="mailto:contact@levelup-ecosystem.com?subject=Travel%20Advisory%20Inquiry"
              className="w-full py-4 border border-[#2C2A26] hover:bg-[#2C2A26] hover:text-[#FAF8F5] text-[#2C2A26] uppercase tracking-widest text-xs font-medium transition-colors text-center block"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
