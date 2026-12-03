import React from 'react';

interface WindTurbineProps {
  x: number;
  y: number;
  scale?: number;
  speedClass?: 'eco-spin-slow' | 'eco-spin-fast';
}

const WindTurbine: React.FC<WindTurbineProps> = ({
  x,
  y,
  scale = 1,
  speedClass = 'eco-spin-slow',
}) => {
  const bladePath = 'M 0 -4 C 3.8 -22 3.2 -54 0 -76 C -3.2 -54 -3.8 -22 0 -4 Z';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground shadow */}
      <ellipse cx="0" cy="118" rx="22" ry="3.5" fill="#cbd5e1" opacity="0.55" />
      {/* Tapered tower */}
      <path
        d="M -6.5 118 L -3 6 L 3 6 L 6.5 118 Z"
        fill="#f8fafc"
        stroke="#1e293b"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <line x1="-2.5" y1="118" x2="2.5" y2="118" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />

      {/* Spinning 3-blade rotor centered at exact (0,0) */}
      <g className={speedClass} style={{ transformOrigin: '0px 0px' }}>
        <path d={bladePath} fill="#f8fafc" stroke="#1e293b" strokeWidth="2.1" strokeLinejoin="round" />
        <path
          d={bladePath}
          transform="rotate(120)"
          fill="#f8fafc"
          stroke="#1e293b"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d={bladePath}
          transform="rotate(240)"
          fill="#f8fafc"
          stroke="#1e293b"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </g>

      {/* Rotor hub */}
      <circle cx="0" cy="0" r="5.2" fill="#ffffff" stroke="#1e293b" strokeWidth="2.2" />
      <circle cx="0" cy="0" r="1.8" fill="#65a30d" />
    </g>
  );
};

interface SolarPanelProps {
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}

const SolarPanel: React.FC<SolarPanelProps> = ({ x, y, scale = 1, flip = false }) => {
  const skew = flip ? -14 : 14;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Stand & base */}
      <line x1="0" y1="22" x2="0" y2="48" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="-26" y1="48" x2="26" y2="48" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
      {/* Panel frame */}
      <g transform={`skewX(${skew})`}>
        <rect
          x="-46"
          y="-24"
          width="92"
          height="50"
          rx="4"
          fill="#e2e8f0"
          stroke="#1e293b"
          strokeWidth="2.5"
        />
        <rect
          x="-41"
          y="-19"
          width="82"
          height="40"
          rx="2"
          fill="#38bdf8"
          stroke="#1e293b"
          strokeWidth="1.8"
        />
        {/* Solar cell grid */}
        <g stroke="#0c4a6e" strokeWidth="1.3" opacity="0.85">
          <line x1="-20.5" y1="-19" x2="-20.5" y2="21" />
          <line x1="0" y1="-19" x2="0" y2="21" />
          <line x1="20.5" y1="-19" x2="20.5" y2="21" />
          <line x1="-41" y1="-6" x2="41" y2="-6" />
          <line x1="-41" y1="7.5" x2="41" y2="7.5" />
        </g>
        {/* Subtle solar shimmer highlight */}
        <path
          d="M -36 -15 L -16 -15 L -28 16 L -38 16 Z"
          fill="#ffffff"
          className="eco-sun-shimmer"
        />
      </g>
    </g>
  );
};

export const RenewableBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white select-none"
    >
      {/* Subtle white radial luminance canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 88% 88%, rgba(236, 252, 203, 0.28) 0%, rgba(255, 255, 255, 0) 58%)',
        }}
      />

      {/* Fixed bottom-right animated renewable ecosystem illustration */}
      <div
        className="absolute -bottom-6 -right-6 sm:-bottom-4 sm:-right-4 w-[390px] sm:w-[540px] lg:w-[680px] xl:w-[740px] opacity-[0.44] sm:opacity-[0.52]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 88% at 68% 68%, #000 56%, rgba(0,0,0,0.45) 78%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 88% 88% at 68% 68%, #000 56%, rgba(0,0,0,0.45) 78%, transparent 100%)',
        }}
      >
        <svg
          viewBox="0 0 640 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          {/* Circular Eco Cycle Flow Arcs */}
          <g className="eco-orbit-slow" style={{ transformOrigin: '332px 355px' }}>
            <circle
              cx="332"
              cy="355"
              r="186"
              stroke="#7dd3fc"
              strokeWidth="2.2"
              strokeDasharray="34 18 14 22"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle
              cx="332"
              cy="355"
              r="174"
              stroke="#bae6fd"
              strokeWidth="1.8"
              strokeDasharray="24 28"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>

          {/* Sun & Animated Rays + Green Photon Arrows */}
          <g transform="translate(308, 62)">
            {/* Slowly rotating sun rays */}
            <g className="eco-spin-very-slow" style={{ transformOrigin: '0px 0px' }}>
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = i * 22.5;
                const inner = 27;
                const outer = i % 2 === 0 ? 44 : 37;
                return (
                  <line
                    key={i}
                    x1="0"
                    y1={-inner}
                    x2="0"
                    y2={-outer}
                    transform={`rotate(${angle})`}
                    stroke="#f59e0b"
                    strokeWidth={i % 2 === 0 ? '2.5' : '1.9'}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
            <circle cx="0" cy="0" r="22" fill="#f59e0b" />
            <circle cx="0" cy="0" r="17" fill="#fbbf24" />
          </g>

          {/* Sunbeam lines & animated green energy arrows down toward solar panels */}
          <g className="eco-sun-rays">
            <line x1="258" y1="88" x2="188" y2="118" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <line x1="268" y1="96" x2="212" y2="148" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <line x1="358" y1="88" x2="425" y2="118" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <line x1="348" y1="96" x2="404" y2="148" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />

            {/* Green directional sun-to-panel arrows */}
            <g stroke="#65a30d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="286" y1="108" x2="262" y2="162" />
              <polyline points="258,155 262,163 269,158" fill="none" />

              <line x1="308" y1="112" x2="308" y2="166" />
              <polyline points="303,159 308,167 313,159" fill="none" />

              <line x1="330" y1="108" x2="354" y2="162" />
              <polyline points="347,158 354,163 358,155" fill="none" />
            </g>
          </g>

          {/* Wind Turbines (Left Pair + Upper-Right Pair) */}
          <WindTurbine x={142} y={208} scale={1.15} speedClass="eco-spin-slow" />
          <WindTurbine x={178} y={258} scale={0.74} speedClass="eco-spin-fast" />

          <WindTurbine x={476} y={134} scale={0.78} speedClass="eco-spin-fast" />
          <WindTurbine x={506} y={162} scale={0.56} speedClass="eco-spin-slow" />

          {/* Center-Top Solar PV Panels */}
          <SolarPanel x={268} y={222} scale={0.95} flip={false} />
          <SolarPanel x={378} y={214} scale={0.96} flip={true} />

          {/* Middle-Right Clean Power Facility + Slanted Solar PV */}
          <g transform="translate(465, 294)">
            {/* Rising animated steam puffs */}
            <g className="eco-steam-drift">
              <path
                d="M 48 -48 C 40 -52 38 -62 46 -66 C 48 -74 62 -76 68 -68 C 76 -66 78 -54 70 -50 C 66 -46 54 -46 48 -48 Z"
                fill="#f1f5f9"
                stroke="#1e293b"
                strokeWidth="2"
              />
              <path
                d="M 80 -44 C 76 -50 80 -60 88 -62 C 92 -70 106 -68 110 -58 C 118 -54 116 -42 106 -40 C 98 -38 86 -38 80 -44 Z"
                fill="#ffffff"
                stroke="#1e293b"
                strokeWidth="2"
              />
            </g>

            {/* Cooling towers */}
            <path d="M 48 -40 L 66 -40 L 70 10 L 44 10 Z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.2" />
            <path d="M 78 -34 L 96 -34 L 100 12 L 74 12 Z" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.2" />

            {/* Facility block */}
            <rect x="40" y="6" width="68" height="44" rx="2" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.3" />
            <rect x="52" y="18" width="9" height="16" rx="1.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.6" />
            <rect x="69" y="18" width="9" height="16" rx="1.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.6" />
            <rect x="86" y="18" width="9" height="16" rx="1.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.6" />

            {/* Solar panel angled beside facility */}
            <g transform="translate(-8, 22)">
              <path d="M -52 28 C -36 10 -12 8 6 28 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="2" />
              <g transform="skewX(16)">
                <rect x="-40" y="-26" width="84" height="48" rx="3" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.3" />
                <rect x="-35" y="-21" width="74" height="38" rx="1.5" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.7" />
                <g stroke="#0c4a6e" strokeWidth="1.2" opacity="0.85">
                  <line x1="-16.5" y1="-21" x2="-16.5" y2="17" />
                  <line x1="2" y1="-21" x2="2" y2="17" />
                  <line x1="20.5" y1="-21" x2="20.5" y2="17" />
                  <line x1="-35" y1="-8" x2="39" y2="-8" />
                  <line x1="-35" y1="5" x2="39" y2="5" />
                </g>
              </g>
            </g>
            <line x1="-70" y1="50" x2="122" y2="50" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Left Mountains, Hydroelectric Dam & Flowing River */}
          <g transform="translate(26, 290)">
            {/* Back slate mountains */}
            <path d="M 18 98 L 62 52 L 96 86 L 122 58 L 164 98 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
            {/* Front green hills */}
            <path d="M 10 98 C 30 74 62 72 86 98 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="2.2" />
            <path d="M 64 98 C 88 68 128 66 154 98 Z" fill="#65a30d" stroke="#1e293b" strokeWidth="2.2" />

            {/* Hydroelectric dam */}
            <g transform="translate(212, 22)">
              {/* Dam side bushes */}
              <path d="M -26 68 C -22 52 -4 50 4 68 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="2" />
              <path d="M 104 68 C 110 48 134 46 146 68 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="2" />
              <path d="M 134 68 C 140 54 158 54 166 68 Z" fill="#65a30d" stroke="#1e293b" strokeWidth="2" />

              {/* Main dam structure */}
              <path d="M 0 18 L 104 18 L 104 68 L 0 68 Z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M 104 18 L 136 8 L 144 68 L 104 68 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.4" strokeLinejoin="round" />
              {/* Top intake gates */}
              <rect x="18" y="8" width="26" height="10" rx="1.5" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
              <rect x="60" y="8" width="26" height="10" rx="1.5" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
              {/* Control room windows */}
              <g fill="#f8fafc" stroke="#1e293b" strokeWidth="1.4">
                <rect x="112" y="24" width="6" height="8" rx="1" />
                <rect x="123" y="22" width="6" height="8" rx="1" />
                <rect x="112" y="38" width="6" height="8" rx="1" />
                <rect x="123" y="36" width="6" height="8" rx="1" />
              </g>

              {/* Water arches cascading out */}
              <path d="M 12 68 L 12 34 C 12 27 26 27 26 34 L 26 68 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
              <path d="M 45 68 L 45 34 C 45 27 59 27 59 34 L 59 68 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
              <path d="M 78 68 L 78 34 C 78 27 92 27 92 34 L 92 68 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
            </g>

            {/* River banks & flowing blue river */}
            <path
              d="M 218 90 C 175 110 100 132 76 184 L 76 236 L 198 236 C 202 186 244 134 316 90 Z"
              fill="#d97706"
              opacity="0.35"
            />
            <path
              d="M 226 90 C 194 114 96 132 82 186 L 82 246 C 92 238 100 250 110 242 C 122 234 128 248 140 240 C 154 232 162 248 176 240 C 186 232 192 244 198 236 C 198 184 242 132 308 90 Z"
              fill="#38bdf8"
              stroke="#1e293b"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {/* Animated white/sky flow streaks down the river */}
            <g stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" className="eco-water-flow">
              <path d="M 244 102 C 218 124 160 150 138 192" strokeDasharray="16 14" />
              <path d="M 272 104 C 242 128 190 154 166 206" strokeDasharray="14 16" />
              <path d="M 112 186 L 112 226" strokeDasharray="12 10" />
              <path d="M 148 178 L 148 222" strokeDasharray="10 12" />
            </g>
          </g>

          {/* Bottom-Right Green Trees + Gently Drifting Leaves */}
          <g transform="translate(485, 456)">
            {/* Trunks & canopies */}
            <path d="M -38 36 L -38 86 M -38 56 L -48 44" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
            <path d="M 48 38 L 48 86 M 48 56 L 58 46" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="-40" cy="24" r="30" fill="#65a30d" stroke="#1e293b" strokeWidth="2.1" />
            <circle cx="48" cy="28" r="28" fill="#65a30d" stroke="#1e293b" strokeWidth="2.1" />

            {/* Center foreground hero tree */}
            <path d="M 4 12 L 4 88 M 4 46 L -12 30 M 4 40 L 18 26" stroke="#78350f" strokeWidth="7.5" strokeLinecap="round" />
            <circle cx="4" cy="4" r="34" fill="#84cc16" stroke="#1e293b" strokeWidth="2.2" />
            <circle cx="-22" cy="18" r="22" fill="#84cc16" stroke="#1e293b" strokeWidth="2.2" />
            <circle cx="28" cy="18" r="22" fill="#84cc16" stroke="#1e293b" strokeWidth="2.2" />
            <line x1="-72" y1="88" x2="82" y2="88" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Bottom-Center Clean Energy Facility with Gentle Rising Steam */}
          <g transform="translate(306, 520)">
            <g className="eco-steam-drift-delayed">
              <path
                d="M 8 -22 C -4 -26 -6 -42 8 -46 C 12 -58 32 -58 38 -46 C 48 -44 50 -28 38 -22 Z"
                fill="#ffffff"
                stroke="#1e293b"
                strokeWidth="2.1"
              />
            </g>
            <path d="M 10 -14 L 30 -14 L 36 28 L 4 28 Z" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.2" />
            <rect x="-24" y="28" width="94" height="58" rx="3" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.3" />
            <path d="M -24 50 L 70 50" stroke="#1e293b" strokeWidth="2" />
            <path d="M 22 28 L 22 86" stroke="#1e293b" strokeWidth="2" />
          </g>

          {/* Animated Drifting Green Leaves */}
          <g className="eco-leaf-float-a">
            <path d="M 256 138 C 264 132 272 138 266 148 C 258 148 254 144 256 138 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="1.6" />
          </g>
          <g className="eco-leaf-float-b">
            <path d="M 382 130 C 390 124 398 130 392 140 C 384 140 380 136 382 130 Z" fill="#65a30d" stroke="#1e293b" strokeWidth="1.6" />
          </g>
          <g className="eco-leaf-float-a">
            <path d="M 410 412 C 418 406 426 412 420 422 C 412 422 408 418 410 412 Z" fill="#84cc16" stroke="#1e293b" strokeWidth="1.6" />
          </g>
          <g className="eco-leaf-float-b">
            <path d="M 556 392 C 564 386 572 392 566 402 C 558 402 554 398 556 392 Z" fill="#65a30d" stroke="#1e293b" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </div>
  );
};
