import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/sustechsData';
import { PageId } from '../types';
import winterGridBackupImg from '../assets/images/winter_christmas_white_batteries_1796298273905.jpg';

interface HeroProps {
  onOpenConsultation: () => void;
  onNavigate?: (page: PageId) => void;
}

interface HeroSlide {
  id: string;
  tabLabel: string;
  captionTitle: string;
  captionSub: string;
  mediaType: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  kickerParts: [string, string, string];
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  highlights: [string, string, string, string];
  secondaryLink?: {
    label: string;
    page: PageId;
  };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'showroom-video',
    tabLabel: '01',
    captionTitle: 'Poole Centre of Excellence',
    captionSub: '441 Poole Road · Showroom Tour',
    mediaType: 'video',
    src: '/assets/aistudio/showroom_hero_tour.mp4',
    poster: '/assets/aistudio/SusTechS_841fafa9.webp',
    alt: 'Sustechs Poole Centre of Excellence renewable energy showroom video tour',
    kickerParts: [
      'South Coast Renewable Engineering',
      'Poole Centre of Excellence',
      `MCS ${COMPANY_DETAILS.mcsNumber}`,
    ],
    headlineLead: 'Solar Panels & Clean Energy.',
    headlineAccent: 'Engineered in Poole, Dorset.',
    subtitle:
      'Sustechs designs, supplies, and installs precision commercial and domestic solar PV arrays, battery energy storage systems (BESS), heat pumps, and EV charging infrastructure across Poole, Bournemouth, Dorset, and Hampshire with full SSEN G99 grid approvals.',
    highlights: [
      'MCS Certified (NIC-600637) & RECC Assured',
      'Full SSEN G98/G99 DNO Grid Connection',
      '100% First-Year Full Expensing Tax Relief',
      '£7,500 Boiler Upgrade Scheme & 0% VAT',
    ],
  },
  {
    id: 'sustainability-award-2024',
    tabLabel: '02',
    captionTitle: 'Big Sustainability Awards',
    captionSub: '2024 Winner · Technical Director David Saraby',
    mediaType: 'image',
    src: '/assets/aistudio/David_Saraby_664e076c.jpg',
    alt: 'Technical Director David Saraby holding Sustechs 2024 Winner trophy at The Big Sustainability Awards',
    kickerParts: [
      'The Big Sustainability Awards',
      '2024 Winner',
      'Southern Sustainability Partnership',
    ],
    headlineLead: 'Award-winning clean energy.',
    headlineAccent: '2024 Sustainability Winner.',
    subtitle:
      'Pictured with Technical Director David Saraby collecting our 2024 prize at The Big Sustainability Awards. Recognised across the South Coast for over 20 years of proven solar PV engineering, commercial decarbonisation, and low-carbon technology delivery across Dorset and Hampshire.',
    highlights: [
      '2024 Big Sustainability Awards Winner',
      'Led by Technical Director David Saraby',
      '20+ Years Engineering Excellence (Est. 2006)',
      'Trusted Across Dorset, Hampshire & UK',
    ],
    secondaryLink: {
      label: 'Our 20-Year Story',
      page: 'about',
    },
  },
  {
    id: 'solar-pergola-project',
    tabLabel: '03',
    captionTitle: 'Signature Dorset Project',
    captionSub: 'Architectural Poolside Solar Pergola',
    mediaType: 'image',
    src: '/assets/aistudio/IMG_3221_2IoGDUS_4d16fe8b.png',
    alt: 'Sustechs bespoke 10-panel all-black architectural poolside solar PV pergola installation in Dorset',
    kickerParts: [
      'Featured Dorset Project',
      'Architectural Solar PV',
      'GivEnergy Storage',
    ],
    headlineLead: 'Bespoke architectural solar.',
    headlineAccent: 'Engineered to stand out.',
    subtitle:
      'One of our most noticeable residential installations—a custom white poolside pergola integrated with a 10-panel all-black solar PV canopy and GivEnergy hybrid battery storage, generating clean power for both the property and outdoor pool.',
    highlights: [
      '10-Panel All-Black Solar Pergola Canopy',
      'GivEnergy Hybrid Inverter & Battery Bank',
      'Powers Both Residence & Heated Pool',
      '0% VAT MCS & NICEIC Certified Install',
    ],
    secondaryLink: {
      label: 'View Solar Pergola Case Study',
      page: 'case-study-solar-pergola',
    },
  },
  {
    id: 'winter-deals-grid-resilience',
    tabLabel: '04',
    captionTitle: 'Winter Deals & Backup',
    captionSub: 'Grid Outage Protection · 0% VAT',
    mediaType: 'image',
    src: winterGridBackupImg,
    alt: 'Snow-dusted Christmas trees outside a modern British home with wall-mounted home batteries, solar inverters, and smart EV chargers inside the lit garage bay',
    kickerParts: [
      'Winter Deals & Grid News',
      'Outage Backup Resilience',
      '0% VAT Eligible',
    ],
    headlineLead: 'Stay powered through',
    headlineAccent: 'winter grid outages.',
    subtitle:
      'With recent UK winter grid margin notices and storm outage preparedness in the headlines, protect your property with automatic whole-home battery backup. Ask about Sustechs’ seasonal Winter Solar & Battery Deals across GivEnergy, Fox ESS, and Tesla Powerwall 3—installed with 0% VAT across Dorset & Hampshire.',
    highlights: [
      'Seasonal Winter Solar & Battery Backup Deals',
      'Seamless Outage Switchover (EPS / Gateway)',
      '0% VAT Domestic · Commercial Full Expensing',
      'Priority Winter Surveys Across Poole & Dorset',
    ],
    secondaryLink: {
      label: 'View Whole-Home Backup Case Study',
      page: 'case-study-givenergy-all-in-one',
    },
  },
];

const AUTO_ADVANCE_MS = 8500;

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onNavigate }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  // Smooth scroll position tracking with requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-advance carousel unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeSlideIndex]);

  // Sync video playback with active slide & pause state
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;
    video.muted = true;

    if (currentSlide.mediaType === 'video' && !isPaused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [currentSlide.mediaType, isPaused, videoError]);

  const goToPrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  // Calculate scroll-based opacity: smoothly fades from 1.0 at top down to 0 at ~400px scroll
  const scrollFadeThreshold = 400;
  const contentOpacity = Math.max(0, Math.min(1, 1 - scrollY / scrollFadeThreshold));
  const contentTranslateY = Math.min(45, (scrollY / scrollFadeThreshold) * 40);
  const isContentHidden = contentOpacity < 0.02;

  return (
    <section className="relative isolate min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-28 lg:pt-32 lg:pb-28 bg-slate-950">
      {/* Carousel Media Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none bg-slate-950">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlideIndex;

          if (slide.mediaType === 'video') {
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden={!isActive}
              >
                {!videoError ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster={slide.poster}
                    onError={() => setVideoError(true)}
                    aria-label={slide.alt}
                    className="h-full w-full object-cover object-[50%_55%]"
                  >
                    <source src={slide.src} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={slide.poster || '/assets/aistudio/SusTechS_841fafa9.webp'}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </div>
            );
          }

          const isPortraitAwardPhoto = slide.id === 'sustainability-award-2024';

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={!isActive}
            >
              {isPortraitAwardPhoto ? (
                <div className="relative h-full w-full bg-slate-950">
                  <div className="absolute inset-0 lg:left-[40%] overflow-hidden">
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_15%]"
                    />
                    {/* Soft left feather so portrait blends seamlessly into the slate hero panel */}
                    <div
                      className="hidden lg:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* 
        Asymmetric Cinematic Contrast Scrim:
        Darker on the left to guarantee WCAG AA text legibility over all slides,
        and dynamically lightens as user scrolls.
      */}
      <div
        className="absolute inset-0 z-10 transition-opacity duration-300 pointer-events-none"
        style={{
          opacity: Math.max(0.25, 1 - (scrollY / 600) * 0.7),
          backgroundImage:
            currentSlide.id === 'sustainability-award-2024'
              ? 'linear-gradient(to right, rgba(15, 23, 42, 0.96) 0%, rgba(15, 23, 42, 0.85) 45%, rgba(15, 23, 42, 0.12) 78%, rgba(15, 23, 42, 0.18) 100%)'
              : 'linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.65) 52%, rgba(15, 23, 42, 0.16) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft, tall top fade so header links remain legible with zero hard band */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 z-10 bg-gradient-to-b from-slate-950/45 via-slate-950/15 to-transparent"
        aria-hidden="true"
      />

      {/* Vertical fade to blend smoothly into the white sections below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-10 bg-gradient-to-t from-white via-white/60 to-transparent"
        aria-hidden="true"
      />

      {/* Hero Carousel Controls (Centered at Bottom) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2 border border-slate-200 text-xs text-slate-700 shadow-lg shadow-slate-900/15 w-max max-w-[calc(100%-2rem)]">
        <div className="pr-3 border-r border-slate-200 hidden md:block">
          <div className="font-semibold text-[11px] text-slate-900 tracking-tight whitespace-nowrap">
            {currentSlide.captionTitle}
          </div>
          <div className="text-[10px] text-slate-500 whitespace-nowrap">
            {currentSlide.captionSub}
          </div>
        </div>

        <button
          type="button"
          onClick={goToPrevSlide}
          aria-label="Previous slide"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1" role="tablist" aria-label="Hero showcase slides">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${idx + 1}: ${slide.captionTitle}`}
                onClick={() => setActiveSlideIndex(idx)}
                className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {slide.tabLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goToNextSlide}
          aria-label="Next slide"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={togglePlayPause}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 ml-0.5"
          title={isPaused ? 'Resume hero showcase' : 'Pause hero showcase'}
          aria-label={isPaused ? 'Resume hero showcase' : 'Pause hero showcase'}
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-lime-700" />
              <span className="text-[11px] font-medium">Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-lime-700" />
              <span className="text-[11px] font-medium">Pause</span>
            </>
          )}
        </button>
      </div>

      {/* Main Hero Writing — changes dynamically with active carousel slide */}
      <div
        className={`relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full will-change-transform ${
          isContentHidden ? 'pointer-events-none' : ''
        }`}
        style={{
          opacity: contentOpacity,
          transform: `translate3d(0, -${contentTranslateY}px, 0)`,
        }}
      >
        <div key={currentSlide.id} className="max-w-xl lg:max-w-2xl">
          {/* Frameless Kicker */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-lime-400 drop-shadow-md">
            <span>{currentSlide.kickerParts[0]}</span>
            <span aria-hidden="true">·</span>
            <span>{currentSlide.kickerParts[1]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-lime-300">{currentSlide.kickerParts[2]}</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance] drop-shadow-xl">
            {currentSlide.headlineLead}{' '}
            <span className="bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] bg-clip-text text-transparent">
              {currentSlide.headlineAccent}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 [text-wrap:balance] drop-shadow-md">
            {currentSlide.subtitle}
          </p>

          {/* Trust Markers */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-100">
            {currentSlide.highlights.map((item) => (
              <div key={item} className="flex items-center gap-2 drop-shadow-md">
                <CheckCircle2 className="h-4 w-4 text-lime-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA + Optional Contextual Link */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6BB81C] via-[#99CC14] to-[#DCE627] px-7 py-4 text-sm font-bold text-slate-950 transition-all hover:brightness-110 hover:shadow-xl hover:shadow-lime-500/30 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Request Free Site Survey</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </button>

            {currentSlide.secondaryLink && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate(currentSlide.secondaryLink!.page)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/95 hover:text-lime-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 drop-shadow-md"
              >
                <span>{currentSlide.secondaryLink.label}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
