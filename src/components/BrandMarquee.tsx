import React from 'react';

interface BrandPartner {
  name: string;
  glowRgba: string;
  renderBrandLockup: (uid: string) => React.ReactNode;
}

const BRAND_PARTNERS: BrandPartner[] = [
  {
    name: 'FoxESS',
    glowRgba: 'rgba(236, 72, 153, 0.42)',
    renderBrandLockup: (uid) => (
      <div className="flex items-center gap-2.5">
        <div className="flex flex-col items-end leading-none">
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-[#2E0057]">
            FOX
          </span>
          <span className="text-[8px] font-bold tracking-[0.22em] text-[#2E0057] -mt-0.5">
            ESS
          </span>
        </div>
        <svg viewBox="0 0 36 32" className="h-7 w-8 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-fox-a`} x1="2" y1="4" x2="34" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="35%" stopColor="#EC4899" />
              <stop offset="68%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <linearGradient id={`${uid}-fox-b`} x1="32" y1="2" x2="4" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <path
            d="M17.5 4.2C25.2 4.2 31.2 9.4 31.2 15.8C31.2 22.3 25.1 27.6 17.5 27.6C10.2 27.6 4.8 22.6 4.8 16.2C4.8 9.8 10.1 4.2 17.5 4.2Z"
            stroke={`url(#${uid}-fox-b)`}
            strokeWidth="4.2"
          />
          <path
            d="M16.2 6.8C22.4 6.1 28.4 10.1 28.8 15.6C29.2 21.1 23.8 25.2 17.2 25.5C11.1 25.8 6.8 21.5 7.2 15.8C7.6 10.6 11.2 7.3 16.2 6.8Z"
            stroke={`url(#${uid}-fox-a)`}
            strokeWidth="3.6"
          />
        </svg>
      </div>
    ),
  },
  {
    name: 'Tesla',
    glowRgba: 'rgba(227, 25, 55, 0.42)',
    renderBrandLockup: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4.5 7.6C8.6 5.8 19.4 5.8 23.5 7.6L22.5 9.2C18.8 7.8 9.2 7.8 5.5 9.2L4.5 7.6Z"
            fill="#E31937"
          />
          <path
            d="M7.2 10.5C10.3 9.7 12.1 9.8 14 11.7C15.9 9.8 17.7 9.7 20.8 10.5L19.7 12.3C17.8 11.9 16.6 12 15.7 12.9L14 23.5L12.3 12.9C11.4 12 10.2 11.9 8.3 12.3L7.2 10.5Z"
            fill="#E31937"
          />
        </svg>
        <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.22em] text-slate-900">
          TESLA
        </span>
      </div>
    ),
  },
  {
    name: 'Solis',
    glowRgba: 'rgba(242, 101, 34, 0.45)',
    renderBrandLockup: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="5.2" fill="#F26522" />
          <path
            d="M14 3.5V6.2M14 21.8V24.5M3.5 14H6.2M21.8 14H24.5M6.6 6.6L8.6 8.6M19.4 19.4L21.4 21.4M21.4 6.6L19.4 8.6M8.6 19.4L6.6 21.4"
            stroke="#F26522"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-xl font-black tracking-tight text-[#F26522]">
          solis
        </span>
      </div>
    ),
  },
  {
    name: 'Pylontech',
    glowRgba: 'rgba(0, 102, 179, 0.42)',
    renderBrandLockup: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="5" y="5.5" width="18" height="4.4" rx="1.2" fill="#0066B3" />
          <rect x="5" y="11.8" width="18" height="4.4" rx="1.2" fill="#0088C6" />
          <rect x="5" y="18.1" width="18" height="4.4" rx="1.2" fill="#00A99D" />
        </svg>
        <span className="font-display text-base sm:text-lg font-extrabold tracking-wide text-[#004A8F]">
          PYLONTECH
        </span>
      </div>
    ),
  },
  {
    name: 'Sigenergy',
    glowRgba: 'rgba(185, 28, 28, 0.45)',
    renderBrandLockup: (uid) => (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-sigen`} x1="5" y1="4" x2="18" y2="19" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B91C1C" stopOpacity="0.1" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect x="3.5" y="4.5" width="21" height="20.5" rx="3.5" fill="#B91C1C" />
          <path d="M12.2 2.8L23.2 4.5H12.6L12.2 2.8Z" fill="#B91C1C" />
          <path d="M5.5 4.5H12.6L16.9 18.2L5.5 4.5Z" fill={`url(#${uid}-sigen)`} />
          <rect x="14.6" y="18.4" width="4.4" height="2.4" rx="1.2" fill="#FFFFFF" />
        </svg>
        <div className="flex items-center font-display text-sm sm:text-base font-bold tracking-[0.16em] text-slate-900">
          <span>SI</span>
          <span className="relative inline-block">
            G
            <span className="absolute -top-1 left-0.5 right-1 h-0.5 bg-[#B91C1C] rounded-full" />
          </span>
          <span>ENER</span>
          <span className="relative inline-block">
            G
            <span className="absolute -top-1 left-0.5 right-1 h-0.5 bg-[#B91C1C] rounded-full" />
          </span>
          <span>Y</span>
        </div>
      </div>
    ),
  },
  {
    name: 'myenergi',
    glowRgba: 'rgba(34, 229, 89, 0.48)',
    renderBrandLockup: () => (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 32 28" className="h-6 w-7 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M15.2 4.5L7.4 13.8C6.5 14.9 7.3 16.5 8.7 16.5H15.5L12.8 22.8C12.3 23.9 13.7 24.8 14.6 23.9L24.5 14.2C25.5 13.2 24.8 11.5 23.4 11.5H16.6L19.1 5.4C19.6 4.3 18.1 3.4 17.2 4.3L15.2 4.5Z"
            stroke="#22E559"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M10.2 14H21.8"
            stroke="#22E559"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-lg sm:text-xl font-medium tracking-tight text-slate-800">
          myenergi
        </span>
      </div>
    ),
  },
  {
    name: 'Lewden',
    glowRgba: 'rgba(0, 70, 145, 0.45)',
    renderBrandLockup: () => (
      <div className="flex items-center" aria-label="Lewden">
        <svg viewBox="0 0 88 100" className="h-11 w-auto shrink-0 rounded-[2px]" fill="none" aria-hidden="true">
          <rect width="88" height="100" rx="2" fill="#004691" />
          {/* Top half of split white diamond */}
          <path d="M17 39L44 7L71 39H62.8L44 16.5L25.2 39H17Z" fill="#FFFFFF" />
          {/* Bold white LEWDEN wordmark across the split */}
          <text
            x="44"
            y="55.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="16.5"
            letterSpacing="0.8"
          >
            LEWDEN
          </text>
          {/* Bottom half of split white diamond */}
          <path d="M17 61L44 93L71 61H62.8L44 83.5L25.2 61H17Z" fill="#FFFFFF" />
        </svg>
      </div>
    ),
  },
  {
    name: 'JA Solar',
    glowRgba: 'rgba(0, 68, 158, 0.42)',
    renderBrandLockup: () => (
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 42 26" className="h-5 w-9 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12.5 4V16.8C12.5 19.9 10.3 22 6.8 22H2.5V18.6H6.2C7.8 18.6 8.7 17.8 8.7 16V4H12.5Z"
            fill="#00449E"
          />
          <path
            d="M27.2 4L16.5 22H20.8L28 9.2L35.2 22H39.5L28.8 4H27.2Z"
            fill="#00449E"
          />
          <path d="M23.2 16.2H32.8L31.4 13.6H24.6L23.2 16.2Z" fill="#00449E" />
        </svg>
        <span className="font-display text-base sm:text-lg font-bold tracking-wider text-[#0A0F4E]">
          SOLAR
        </span>
      </div>
    ),
  },
  {
    name: 'JinkoSolar',
    glowRgba: 'rgba(29, 177, 75, 0.45)',
    renderBrandLockup: () => (
      <div className="flex items-end gap-1 leading-none">
        <span className="font-display text-xl sm:text-[22px] font-black italic tracking-tight text-[#16A34A]">
          JinKO
        </span>
        <span className="font-display text-sm sm:text-base font-bold italic text-[#7AC143] pb-1.5">
          Solar
        </span>
      </div>
    ),
  },
  {
    name: 'SolarEdge',
    glowRgba: 'rgba(227, 30, 36, 0.45)',
    renderBrandLockup: () => (
      <div className="flex items-center leading-none">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 pr-1">
          solar
        </span>
        <span className="inline-flex items-center justify-center bg-[#E31E24] text-white font-display text-lg sm:text-xl font-extrabold tracking-tight px-2.5 py-0.5 rounded-sm -skew-x-12">
          <span className="skew-x-12">edge</span>
        </span>
      </div>
    ),
  },
];

const BrandItem: React.FC<{ brand: BrandPartner }> = ({ brand }) => {
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      tabIndex={0}
      style={
        {
          '--brand-glow': brand.glowRgba,
        } as React.CSSProperties
      }
      className="group/brand relative flex items-center px-4 py-2.5 rounded-xl opacity-85 transition-all duration-200 cursor-default select-none whitespace-nowrap shrink-0 hover:opacity-100 hover:scale-110 hover:-translate-y-0.5 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-lime-600"
    >
      {/* Luminous ambient highlight under cursor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-200 group-hover/brand:opacity-100 group-focus-visible/brand:opacity-100"
        style={{
          background:
            'radial-gradient(circle at center, var(--brand-glow) 0%, rgba(255,255,255,0) 72%)',
          filter: 'blur(10px)',
        }}
      />

      <div className="relative transition-all duration-200 group-hover/brand:[filter:drop-shadow(0_0_8px_var(--brand-glow))_brightness(1.06)]">
        {brand.renderBrandLockup(uid)}
      </div>
    </div>
  );
};

export const BrandMarquee: React.FC = () => {
  return (
    <section
      aria-label="Approved renewable hardware brands we install"
      className="relative bg-white/85 backdrop-blur-[2px] border-y border-slate-200/80 py-5 sm:py-6 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Trusted Hardware Partners We Install
        </span>
      </div>

      <div className="brand-marquee-container relative w-full overflow-hidden">
        {/* Soft white edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent"
        />

        <div className="brand-marquee-track flex w-max items-center gap-6 sm:gap-10 py-1.5">
          <div className="flex items-center gap-6 sm:gap-10 shrink-0">
            {BRAND_PARTNERS.map((brand) => (
              <BrandItem key={`primary-${brand.name}`} brand={brand} />
            ))}
          </div>

          <div className="flex items-center gap-6 sm:gap-10 shrink-0" aria-hidden="true">
            {BRAND_PARTNERS.map((brand) => (
              <BrandItem key={`duplicate-${brand.name}`} brand={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
