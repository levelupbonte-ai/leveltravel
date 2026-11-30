/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { FAQ_ITEMS } from '../constants';
import { gsap } from '../utils/gsap';

export const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const categories = ['All', 'Appointments', 'Visa Requirements', 'Fees & Policies'];

  const filteredFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.faq-title-inner',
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
          '.faq-item',
          { y: 36, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: '.faq-list',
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
      id="faq"
      className="py-24 md:py-36 px-6 md:px-10 lg:px-14 bg-[#F5F2EB] border-t border-[#D6D1C7] overflow-x-clip"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Corner Sticky Header & Filter */}
        <div className="faq-left lg:col-span-4 lg:sticky lg:top-28 space-y-5">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#8B734B] block">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] font-normal leading-tight overflow-hidden pb-1">
            <span className="faq-title-inner block">Key Questions</span>
          </h2>

          <div className="flex flex-wrap lg:flex-col items-start gap-3 pt-4 border-t border-[#D6D1C7]/70">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-widest pb-1 border-b transition-all duration-200 whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'border-[#2C2A26] text-[#2C2A26] font-medium'
                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right Edge Hairline Accordion */}
        <div className="faq-list lg:col-span-8 divide-y divide-[#D6D1C7] border-t border-b border-[#D6D1C7]">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="faq-item py-6 md:py-7 transition-colors will-change-transform">
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left flex items-start justify-between gap-6 group"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8B734B] block">
                      0{idx + 1} · {faq.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif text-[#2C2A26] group-hover:opacity-75 transition-opacity font-normal">
                      {faq.question}
                    </h3>
                  </div>
                  <span className="text-2xl font-light text-[#A8A29E] group-hover:text-[#2C2A26] transition-colors shrink-0 pt-1">
                    {isOpen ? '—' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-8 md:pr-14 text-sm text-[#5D5A53] font-light leading-relaxed animate-fade-in-up">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
