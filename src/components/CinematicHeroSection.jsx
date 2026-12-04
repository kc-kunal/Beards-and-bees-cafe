import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { createCafeWalkthrough } from './hero/CafeWalkthroughEngine';
import { REAL_IMAGES } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

const SCENES_META = [
  { id: '01', label: 'Exterior' },
  { id: '02', label: 'Entrance' },
  { id: '03', label: 'Interior' },
  { id: '04', label: 'Experience' },
  { id: '05', label: 'Birds & Bees' },
];

export default function CinematicHeroSection({ onScrollTo }) {
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);
  const engineRef = useRef(null);

  const scene1Ref = useRef(null);
  const scene2Ref = useRef(null);
  const scene3Ref = useRef(null);
  const scene4Ref = useRef(null);
  const scene5Ref = useRef(null);
  const scrollPromptRef = useRef(null);
  const progressBarRef = useRef(null);
  const bottomTransitionRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [ctaInteractive, setCtaInteractive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    const host = canvasHostRef.current;
    if (!host) return undefined;

    const isMobile = window.innerWidth < 768;

    let engine = null;
    try {
      engine = createCafeWalkthrough({
        container: host,
        isMobile,
        reducedMotion: prefersReduced,
        onReady: () => {
          setIsReady(true);
        },
      });
      engineRef.current = engine;
    } catch {
      setWebglFallback(true);
      setIsReady(true);
    }

    const onResize = () => {
      engine?.handleResize();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize, { passive: true });

    const readyTimeout = window.setTimeout(() => setIsReady(true), 900);

    if (prefersReduced) {
      setCtaInteractive(true);
      return () => {
        window.clearTimeout(readyTimeout);
        window.removeEventListener('resize', onResize);
        engine?.dispose();
        engineRef.current = null;
      };
    }

    let lastSceneIdx = 0;
    let lastCtaState = false;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const mobileView = context.conditions.isMobile;

        gsap.set(scene1Ref.current, { opacity: 1, y: 0 });
        gsap.set([scene2Ref.current, scene3Ref.current, scene4Ref.current, scene5Ref.current], {
          opacity: 0,
          y: 24,
        });
        gsap.set(scrollPromptRef.current, { opacity: 1 });
        gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(bottomTransitionRef.current, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: mobileView ? '+=2300' : '+=3800',
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              engine?.setProgress(p);

              const nextScene =
                p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.64 ? 2 : p < 0.85 ? 3 : 4;
              if (nextScene !== lastSceneIdx) {
                lastSceneIdx = nextScene;
                setActiveScene(nextScene);
              }

              const nextCta = p >= 0.84;
              if (nextCta !== lastCtaState) {
                lastCtaState = nextCta;
                setCtaInteractive(nextCta);
              }
            },
          },
        });

        tl.to(progressBarRef.current, { scaleX: 1, duration: 1, ease: 'none' }, 0);

        // Scene 1 – Exterior Reveal -> fade out as camera enters
        tl.to(scrollPromptRef.current, { opacity: 0, duration: 0.08, ease: 'power1.out' }, 0.05);
        tl.to(
          scene1Ref.current,
          { opacity: 0, y: -22, duration: 0.09, ease: 'power2.inOut' },
          0.13
        );

        // Scene 2 – Enter the Cafe (0.21 -> 0.39)
        tl.to(
          scene2Ref.current,
          { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
          0.21
        ).to(
          scene2Ref.current,
          { opacity: 0, y: -16, duration: 0.06, ease: 'power2.in' },
          0.34
        );

        // Scene 3 – Interior Exploration (0.42 -> 0.63)
        tl.to(
          scene3Ref.current,
          { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
          0.42
        ).to(
          scene3Ref.current,
          { opacity: 0, y: -16, duration: 0.06, ease: 'power2.in' },
          0.58
        );

        // Scene 4 – Cafe Experience (0.66 -> 0.84)
        tl.to(
          scene4Ref.current,
          { opacity: 1, y: 0, duration: 0.07, ease: 'power2.out' },
          0.66
        ).to(
          scene4Ref.current,
          { opacity: 0, y: -18, duration: 0.06, ease: 'power2.in' },
          0.8
        );

        // Scene 5 – Final Hero View + smooth bridge into #about (0.86 -> 1.00)
        tl.to(
          scene5Ref.current,
          { opacity: 1, y: 0, duration: 0.08, ease: 'power3.out' },
          0.86
        );
        tl.to(
          bottomTransitionRef.current,
          { opacity: 1, duration: 0.08, ease: 'none' },
          0.92
        );
      },
      sectionRef
    );

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(readyTimeout);
      window.clearTimeout(refreshId);
      window.removeEventListener('resize', onResize);
      mm.revert();
      engine?.dispose();
      engineRef.current = null;
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!engineRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    engineRef.current.setPointer(nx, ny);
  };

  const handlePointerLeave = () => {
    engineRef.current?.setPointer(0, 0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative h-[100svh] min-h-[580px] w-full overflow-hidden bg-[#181D1C] text-[#F5F0E7]"
    >
      {/* Single WebGL Walkthrough Canvas */}
      <div
        ref={canvasHostRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Fallback if WebGL is unavailable */}
      {webglFallback && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: `url(${REAL_IMAGES.gardenInterior.src})` }}
          aria-hidden="true"
        />
      )}

      {/* Subtle Cinematic Vignette & Grain */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141612]/62 via-transparent to-[#141612]/80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141612]/55 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-50" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#F5F0E7]/8"
        aria-hidden="true"
      />

      {/* Initial Loading Veil */}
      <div
        className={`pointer-events-none absolute inset-0 z-40 bg-[#181D1C] flex flex-col items-center justify-center gap-3 transition-opacity duration-700 ${
          isReady ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={isReady}
      >
        <span className="text-[10px] uppercase tracking-[0.32em] text-[#D9B68C]">
          Birds &amp; Bees Cafeto
        </span>
        <span className="w-16 h-px bg-[#F5F0E7]/25 overflow-hidden relative">
          <span className="absolute inset-y-0 left-0 w-1/2 bg-[#D9B68C] animate-pulse" />
        </span>
      </div>

      {/* Storyboard Text Layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 w-full h-full pointer-events-none">
        {/* Scene 1 – Exterior Reveal */}
        <div
          ref={scene1Ref}
          className={`absolute inset-x-4 sm:inset-x-8 ${
            reducedMotion ? 'bottom-16 sm:bottom-24' : 'bottom-28 sm:bottom-28 lg:bottom-32'
          } max-w-xl space-y-3 sm:space-y-4 pointer-events-auto`}
        >
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D9B68C] font-medium">
            01 / Scheme 71 • Indore
          </p>
          <h1 className="font-hero-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.015em] text-[#F5F0E7] font-semibold">
            Find Your Little Escape
          </h1>
          <p className="font-sans-body text-sm sm:text-base text-[#F5F0E7]/84 max-w-md leading-relaxed font-light">
            Coffee, comfort and a little connection with nature.
          </p>
          {reducedMotion && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onScrollTo?.('#experience')}
                data-cursor="MENU"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F5F0E7] text-[#24231F] hover:bg-[#E7D8C3] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
              >
                <span>Explore Our Menu</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onScrollTo?.('#visit')}
                data-cursor="MAP"
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#F5F0E7]/35 hover:border-[#F5F0E7] text-[#F5F0E7] hover:bg-[#394735]/40 text-xs uppercase tracking-[0.2em] transition-all duration-300"
              >
                <MapPin className="w-4 h-4 text-[#D9B68C]" />
                <span>Visit Us</span>
              </button>
            </div>
          )}
        </div>

        {/* Scene 2 – Enter the Cafe */}
        {!reducedMotion && (
          <div
            ref={scene2Ref}
            className="absolute inset-x-4 sm:inset-x-8 bottom-24 sm:bottom-24 max-w-md space-y-2"
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D9B68C]">
              02 / Entering the Cafe
            </p>
            <p className="font-serif-display text-2xl sm:text-4xl text-[#F5F0E7] leading-tight">
              Past the white picket fence beneath Nature&apos;s Nest.
            </p>
          </div>
        )}

        {/* Scene 3 – Interior Exploration */}
        {!reducedMotion && (
          <div
            ref={scene3Ref}
            className="absolute inset-x-4 sm:inset-x-8 bottom-24 sm:bottom-24 max-w-lg space-y-2"
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D9B68C]">
              03 / Inside Birds &amp; Bees
            </p>
            <p className="font-serif-display text-2xl sm:text-4xl text-[#F5F0E7] leading-tight">
              Woven rattan lights, living palms, fairy blossoms &amp; warm brick.
            </p>
          </div>
        )}

        {/* Scene 4 – Cafe Experience */}
        {!reducedMotion && (
          <div
            ref={scene4Ref}
            className="absolute inset-x-4 sm:inset-x-8 top-28 sm:top-32 lg:top-auto lg:bottom-28 max-w-lg space-y-2.5 sm:space-y-3"
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D9B68C] font-medium">
              04 / Cafe Experience
            </p>
            <h2 className="font-hero-display text-3xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#F5F0E7] font-semibold">
              Good Coffee.
              <span className="block italic text-[#E7D8C3] mt-0.5">Better Moments.</span>
            </h2>
          </div>
        )}

        {/* Scene 5 – Final Hero View */}
        {!reducedMotion && (
          <div
            ref={scene5Ref}
            className={`absolute inset-x-4 sm:inset-x-8 bottom-16 sm:bottom-24 max-w-xl space-y-3 sm:space-y-4 ${
              ctaInteractive ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D9B68C] font-medium">
              05 / Welcome Inside • Scheme 71, Indore
            </p>
            <h2 className="font-hero-display text-3xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#F5F0E7] font-semibold">
              Birds &amp; Bees Cafeto
            </h2>
            <p className="text-xs sm:text-sm text-[#F5F0E7]/76 max-w-md leading-relaxed">
              100% Pure Vegetarian Garden Cafe — coffee, wood-fired favourites &amp; open-air calm.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onScrollTo?.('#experience')}
                data-cursor="MENU"
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 bg-[#F5F0E7] text-[#24231F] hover:bg-[#E7D8C3] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
              >
                <span>Explore Our Menu</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onScrollTo?.('#visit')}
                data-cursor="MAP"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 border border-[#F5F0E7]/35 hover:border-[#F5F0E7] text-[#F5F0E7] hover:bg-[#394735]/40 text-[11px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300"
              >
                <MapPin className="w-4 h-4 text-[#D9B68C]" />
                <span>Visit Us</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Minimal Scroll Indicator (Scene 1) */}
      {!reducedMotion && (
        <div
          ref={scrollPromptRef}
          className="pointer-events-none absolute bottom-10 sm:bottom-7 inset-x-0 z-20 flex flex-col items-center gap-1.5 sm:gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#F5F0E7]/65">
            Scroll to Enter
          </span>
          <span className="w-px h-5 sm:h-7 bg-gradient-to-b from-[#D9B68C] to-transparent" />
        </div>
      )}

      {/* Subtle Scene Chapter Indicator + Scrub Progress Rail */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute bottom-5 inset-x-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 text-[9px] uppercase tracking-[0.22em] text-[#F5F0E7]/60">
            <span className="text-[#D9B68C] font-mono">
              {SCENES_META[activeScene]?.id}
            </span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline">{SCENES_META[activeScene]?.label}</span>
          </div>
          <div className="flex-1 max-w-[180px] sm:max-w-xs h-px bg-[#F5F0E7]/18 overflow-hidden">
            <div ref={progressBarRef} className="w-full h-full bg-[#D9B68C]" />
          </div>
        </div>
      )}

      {/* Smooth edge connecting visually into #about (#C4C5BF) below */}
      <div
        ref={bottomTransitionRef}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#C4C5BF]/26 to-transparent z-10"
        aria-hidden="true"
      />
    </section>
  );
}
