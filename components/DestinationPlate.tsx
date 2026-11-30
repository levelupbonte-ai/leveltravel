/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass } from 'lucide-react';

interface DestinationPlateProps {
  id: string;
  name: string;
  region: string;
  country: string;
}

const DESTINATION_COORDS: Record<string, { lat: string; lon: string; code: string }> = {
  'united-arab-emirates': { lat: '25.2048° N', lon: '55.2708° E', code: 'DXB · AUH' },
  australia: { lat: '33.8688° S', lon: '151.2093° E', code: 'SYD · MEL' },
};

export const DestinationPlate: React.FC<DestinationPlateProps> = ({
  id,
  name,
  region,
  country,
}) => {
  const meta = DESTINATION_COORDS[id] || { lat: '00.0000° N', lon: '00.0000° E', code: region.toUpperCase() };

  return (
    <div className="relative w-full h-full bg-[#24221E] text-[#FAF8F5] flex flex-col justify-between p-6 md:p-8 overflow-hidden select-none">
      {/* Subtle architectural meridian SVG background */}
      <svg
        viewBox="0 0 400 500"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#8B734B" strokeWidth="0.5" strokeOpacity="0.4" />
          </pattern>
        </defs>
        <rect width="400" height="500" fill={`url(#grid-${id})`} />
        <circle cx="200" cy="250" r="145" fill="none" stroke="#EAE5D9" strokeWidth="0.75" strokeOpacity="0.4" />
        <circle cx="200" cy="250" r="95" fill="none" stroke="#8B734B" strokeWidth="0.75" strokeDasharray="4 4" />
        <line x1="200" y1="40" x2="200" y2="460" stroke="#EAE5D9" strokeWidth="0.5" strokeOpacity="0.35" />
        <line x1="30" y1="250" x2="370" y2="250" stroke="#EAE5D9" strokeWidth="0.5" strokeOpacity="0.35" />
        {id === 'united-arab-emirates' ? (
          <path
            d="M 110 350 L 200 130 L 290 350 M 145 350 L 200 215 L 255 350"
            fill="none"
            stroke="#C6A66B"
            strokeWidth="1.2"
          />
        ) : (
          <path
            d="M 90 330 Q 145 210 200 280 Q 255 190 310 330 M 120 330 Q 170 250 220 330"
            fill="none"
            stroke="#C6A66B"
            strokeWidth="1.2"
          />
        )}
      </svg>

      {/* Top corners */}
      <div className="relative z-10 flex items-start justify-between text-[11px] font-mono text-[#C4BDAF]">
        <span>{meta.code}</span>
        <span>{region}</span>
      </div>

      {/* Center architectural emblem */}
      <div className="relative z-10 my-auto flex flex-col items-start gap-3">
        <Compass className="w-5 h-5 text-[#C6A66B]" strokeWidth={1.25} />
        <h4 className="text-3xl font-serif font-normal text-[#FAF8F5] leading-tight">
          {name}
        </h4>
        <p className="text-xs text-[#C4BDAF] font-light max-w-[22ch]">
          Consular Entry Dossier · {country}
        </p>
      </div>

      {/* Bottom corners */}
      <div className="relative z-10 flex items-end justify-between text-[10px] font-mono text-[#8B734B] pt-4 border-t border-white/10">
        <span>{meta.lat}</span>
        <span>{meta.lon}</span>
      </div>
    </div>
  );
};
