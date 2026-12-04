import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandMark } from './BrandMark';
import { REAL_IMAGES } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger);

const SANCTUARY_SPECS = [
  { label: 'Kitchen', value: '100% Pure Veg' },
  { label: 'Ambience', value: 'Garden Courtyard' },
  { label: 'Cold Bar', value: 'Shakes & Coffee' },
  { label: 'Avg. Spend', value: 'Approx. ₹600 / 2' },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const leftImgRef = useRef(null);
  const rightImgRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.to(leftImgRef.current, {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to(rightImgRef.current, {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    const ctx = gsap.context(() => {
      gsap.from('.petra-about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#C4C5BF] text-[#212529] overflow-hidden"
    >
      {/* Top Mineral Stone Intro & Dual Staggered Garden Frames */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <p className="petra-about-reveal text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#464942] font-semibold">
            01 / Nature at the Heart of Indore
          </p>
          <h2 className="petra-about-reveal font-serif-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#212529]">
            A Pure-Veg{' '}
            <span className="italic text-[#525445]">Garden Sanctuary</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <div
              ref={leftImgRef}
              className="w-full max-w-[360px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_24px_54px_rgba(33,37,41,0.14)] bg-[#B8BEB3]"
              data-cursor="SPACE"
            >
              <img
                src={REAL_IMAGES.gardenSeating.src}
                alt={REAL_IMAGES.gardenSeating.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6 flex justify-center md:justify-start">
            <div
              ref={rightImgRef}
              className="w-full max-w-[320px] space-y-4 md:mt-12"
            >
              <div
                className="aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_48px_rgba(33,37,41,0.14)] bg-[#B8BEB3]"
                data-cursor="CRAFT"
              >
                <img
                  src={REAL_IMAGES.cafeEspressoPair.src}
                  alt={REAL_IMAGES.cafeEspressoPair.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#3e413b] leading-relaxed px-1">
                Scheme No. 71, Phooti Kothi Circle — white picket rails, living palms,
                speckled terrazzo, and warm woven pendant light.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Petralithe-Inspired Botanical Sage Statement Card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-16 sm:pb-24">
        <div className="relative bg-[#7E9E80] text-[#F5F0E7] rounded-t-3xl rounded-b-[42px] px-6 sm:px-14 py-12 sm:py-16 text-center shadow-[0_28px_60px_rgba(33,37,41,0.14)]">
          <div className="flex justify-center mb-4">
            <BrandMark className="w-8 h-8" strokeColor="#F5F0E7" />
          </div>

          <p className="petra-about-reveal text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#F5F0E7]/85 font-medium">
            Our Inspirations
          </p>

          <h3 className="petra-about-reveal font-serif-display text-3xl sm:text-5xl tracking-[0.04em] uppercase mt-2 text-[#F5F0E7]">
            The Calm of Living Greenery
          </h3>

          <p className="petra-about-reveal italic font-serif-display text-lg sm:text-xl text-[#F5F0E7]/90 mt-2">
            Find Your Little Escape at Birds &amp; Bees Cafeto.
          </p>

          <div className="petra-about-reveal max-w-2xl mx-auto space-y-4 mt-6 text-xs sm:text-sm text-[#F5F0E7]/90 leading-relaxed font-light">
            <p>
              Nestled at Orange Square near Phooti Kothi Circle in Indore, Birds &amp;
              Bees Cafeto blends open-air garden greenery with warm casual dining—crafted
              for slow coffee catch-ups, celebrations, and unhurried evenings.
            </p>
            <p>
              Every dish from the pure-vegetarian kitchen—from stone-baked pizzas and
              pink sauce penne to grilled club sandwiches and cold brews—is prepared to
              be shared under warm rattan lights.
            </p>
          </div>

          <div className="petra-about-reveal grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mt-8 pt-6 border-t border-[#F5F0E7]/25">
            {SANCTUARY_SPECS.map((spec) => (
              <div key={spec.label}>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F5F0E7]/70">
                  {spec.label}
                </p>
                <p className="font-serif-display text-lg sm:text-xl text-[#F5F0E7] mt-0.5">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

          <div className="petra-about-reveal mt-8">
            <a
              href="#experience"
              className="inline-block px-7 py-3 rounded-lg bg-[#C4C5BF] hover:bg-[#F5F0E7] text-[#212529] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Explore Our Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
