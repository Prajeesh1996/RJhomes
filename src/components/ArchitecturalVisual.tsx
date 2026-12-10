import { useState } from 'react';
import { Home } from 'lucide-react';

interface ArchitecturalImageProps {
  src?: string;
  alt: string;
  title?: string;
  blueprintVariant?: 'elevation-a' | 'elevation-b';
  className?: string;
}

function BlueprintElevation({
  variant,
  title,
}: {
  variant: 'elevation-a' | 'elevation-b';
  title: string;
}) {
  return (
    <div
      className="relative w-full h-full bg-[#0B2545] text-white flex flex-col justify-between p-6 overflow-hidden select-none"
      role="img"
      aria-label={`Architectural blueprint elevation for ${title}`}
    >
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#93C5FD" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-blue-200/80">
        <span>{variant === 'elevation-a' ? 'SHEET A-201 · NORTH ELEVATION' : 'SHEET A-104 · COURTYARD PLAN'}</span>
        <span className="tabular-nums">SCALE 1:100</span>
      </div>

      {/* Crisp Architectural Vector Elevation */}
      <div className="relative flex-1 flex items-center justify-center my-2">
        {variant === 'elevation-a' ? (
          <svg
            viewBox="0 0 360 180"
            className="w-full max-w-[320px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground line */}
            <line x1="16" y1="152" x2="344" y2="152" stroke="#93C5FD" strokeWidth="1.5" />
            {/* Left main volume */}
            <rect x="44" y="42" width="142" height="110" stroke="#FFFFFF" strokeWidth="1.75" fill="#13315C" fillOpacity="0.45" />
            {/* Cantilever roof fascia */}
            <rect x="34" y="34" width="166" height="8" stroke="#FFFFFF" strokeWidth="1.5" fill="#1E40AF" fillOpacity="0.5" />
            {/* Right upper studio */}
            <rect x="186" y="64" width="122" height="88" stroke="#FFFFFF" strokeWidth="1.75" fill="#0B2545" fillOpacity="0.6" />
            <line x1="186" y1="108" x2="308" y2="108" stroke="#93C5FD" strokeWidth="1" strokeDasharray="3 3" />
            {/* Architectural glazing bays */}
            <rect x="60" y="58" width="44" height="36" stroke="#BFDBFE" strokeWidth="1.25" />
            <line x1="82" y1="58" x2="82" y2="94" stroke="#BFDBFE" strokeWidth="1" />
            <rect x="114" y="58" width="56" height="36" stroke="#BFDBFE" strokeWidth="1.25" />
            <line x1="142" y1="58" x2="142" y2="94" stroke="#BFDBFE" strokeWidth="1" />
            {/* Ground floor sliders */}
            <rect x="60" y="108" width="110" height="44" stroke="#FFFFFF" strokeWidth="1.25" />
            <line x1="96" y1="108" x2="96" y2="152" stroke="#BFDBFE" strokeWidth="1" />
            <line x1="134" y1="108" x2="134" y2="152" stroke="#BFDBFE" strokeWidth="1" />
            {/* Right bay windows */}
            <rect x="204" y="76" width="84" height="24" stroke="#BFDBFE" strokeWidth="1.25" />
            <rect x="204" y="114" width="38" height="38" stroke="#FFFFFF" strokeWidth="1.25" />
            <rect x="252" y="118" width="36" height="34" stroke="#BFDBFE" strokeWidth="1.25" />
            {/* Dimension lines */}
            <line x1="44" y1="166" x2="308" y2="166" stroke="#60A5FA" strokeWidth="0.9" />
            <line x1="44" y1="162" x2="44" y2="170" stroke="#60A5FA" strokeWidth="0.9" />
            <line x1="308" y1="162" x2="308" y2="170" stroke="#60A5FA" strokeWidth="0.9" />
            <text x="176" y="176" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              50&apos;-0&quot; LOT FRONTAGE · 28&apos;-6&quot; RIDGE
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 360 180"
            className="w-full max-w-[320px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer L-shaped bungalow floor plan */}
            <path
              d="M 42 28 H 318 V 92 H 196 V 154 H 42 Z"
              stroke="#FFFFFF"
              strokeWidth="2"
              fill="#13315C"
              fillOpacity="0.45"
            />
            {/* Courtyard outline */}
            <rect
              x="206"
              y="102"
              width="112"
              height="52"
              stroke="#93C5FD"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            {/* Interior partitions */}
            <line x1="126" y1="28" x2="126" y2="154" stroke="#BFDBFE" strokeWidth="1.25" />
            <line x1="42" y1="92" x2="196" y2="92" stroke="#BFDBFE" strokeWidth="1.25" />
            <line x1="226" y1="28" x2="226" y2="92" stroke="#BFDBFE" strokeWidth="1.25" />
            {/* Glazing terrace markers */}
            <line x1="196" y1="108" x2="196" y2="142" stroke="#60A5FA" strokeWidth="3" />
            <line x1="234" y1="92" x2="302" y2="92" stroke="#60A5FA" strokeWidth="3" />
            {/* Labels */}
            <text x="84" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              PRIMARY SUITE
            </text>
            <text x="176" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              GREAT ROOM
            </text>
            <text x="272" y="64" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              KITCHEN + LOGGIA
            </text>
            <text x="84" y="126" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              GUEST WING
            </text>
            <text x="262" y="131" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              GARDEN COURT
            </text>
          </svg>
        )}
      </div>

      <div className="relative flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-mono text-blue-100/80">
        <span>AARJAY HOMES PVT. LTD.</span>
        <span>ERNAKULAM SERIES</span>
      </div>
    </div>
  );
}

export function ArchitecturalVisual({
  src,
  alt,
  title = 'Aarjay Homes Custom Residence',
  blueprintVariant,
  className = '',
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  if (blueprintVariant) {
    return (
      <div className={`w-full h-full ${className}`}>
        <BlueprintElevation variant={blueprintVariant} title={title} />
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#1E40AF] text-white flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Home className="w-8 h-8 text-blue-200 mb-3" />
        <p className="font-display text-sm font-semibold">{title}</p>
        <p className="text-xs text-blue-200 mt-1">Custom Residential Architecture</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
