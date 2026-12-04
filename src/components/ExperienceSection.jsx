import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { EXPERIENCE_SLIDES, MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';

export default function ExperienceSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [slideIdx, setSlideIdx] = useState(0);

  const visibleMenu =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const currentSlide = EXPERIENCE_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + EXPERIENCE_SLIDES.length) % EXPERIENCE_SLIDES.length);
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % EXPERIENCE_SLIDES.length);

  return (
    <section id="experience" className="relative overflow-x-clip">
      {/* Part A: Petralithe-Styled Mineral Mist Menu Showcase (#D4DCDB) */}
      <div id="menu" className="bg-[#D4DCDB] text-[#212529] py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#525445] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#3f7848]" aria-hidden="true" />
                <span>03 / Pure Veg Collection</span>
              </div>
              <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#212529]">
                Crafted for{' '}
                <span className="italic text-[#525445]">Shared Tables</span>
              </h2>
            </div>

            {/* Clean Mineral Pill Tabs */}
            <div className="flex flex-wrap gap-2">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-[11px] sm:text-xs uppercase tracking-[0.16em] transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#525445] text-[#F5F0E7] font-semibold shadow-sm'
                      : 'bg-[#C4C5BF]/65 text-[#212529]/80 hover:bg-[#B8BEB3]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {visibleMenu.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="group rounded-2xl bg-[#EEF1EE] overflow-hidden shadow-[0_18px_42px_rgba(33,37,41,0.08)] flex flex-col"
                  data-cursor="MENU"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#C4C5BF]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-[#212529]/82 text-[#F5F0E7] text-[9px] uppercase tracking-[0.2em]">
                      {item.accent}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#525445] font-semibold">
                        {item.categoryLabel}
                      </p>
                      <h3 className="font-serif-display text-2xl text-[#212529] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#795C43] font-semibold tracking-wide">
                        {item.subtitle}
                      </p>
                    </div>
                    <p className="text-xs text-[#212529]/72 leading-relaxed pt-3 border-t border-[#212529]/10">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="text-[11px] text-[#212529]/55 mt-7 tracking-wide">
            Menu items &amp; listed Indore prices compiled from public listings; confirm latest dine-in offerings directly at the cafe.
          </p>
        </div>
      </div>

      {/* Part B: Petralithe Deep Earthy Olive Showcase Carousel (#525445) */}
      <div className="relative bg-[#525445] text-[#F5F0E7] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-10 relative">
          {/* Desktop Side Chevrons matching Petralithe Carousel */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous cafe highlight"
            className="hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center text-[#F5F0E7]/75 hover:text-[#F5F0E7] transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next cafe highlight"
            className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center text-[#F5F0E7]/75 hover:text-[#F5F0E7] transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            {/* Left Rounded Featured Image */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="aspect-[4/4] sm:aspect-[5/4] lg:aspect-square max-w-[460px] mx-auto rounded-2xl overflow-hidden shadow-[0_24px_56px_rgba(0,0,0,0.28)] bg-[#3d3f33]"
                >
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.alt}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Minimal Editorial Highlight Copy */}
            <div className="lg:col-span-6 text-center space-y-5 max-w-md mx-auto">
              <div className="flex flex-col items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D9B68C]" />
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#F5F0E7]/75">
                  Inside the Garden &amp;
                </p>
                <h3 className="font-serif-display text-3xl sm:text-4xl tracking-[0.06em] uppercase text-[#F5F0E7]">
                  Experiences
                </h3>
              </div>

              <div className="w-full h-px bg-[#F5F0E7]/20" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#D9B68C]">
                    {currentSlide.number} — {currentSlide.tag}
                  </p>
                  <h4 className="font-serif-display text-2xl sm:text-3xl text-[#F5F0E7]">
                    “{currentSlide.title}”
                  </h4>
                  <p className="text-sm text-[#F5F0E7]/82 leading-relaxed">
                    {currentSlide.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Pagination Dots + Mobile Arrows */}
              <div className="flex items-center justify-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="lg:hidden p-2 text-[#F5F0E7]/75 hover:text-[#F5F0E7]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {EXPERIENCE_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View slide ${idx + 1}: ${s.title}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIdx
                          ? 'w-5 bg-[#F5F0E7]'
                          : 'w-2 bg-[#F5F0E7]/35 hover:bg-[#F5F0E7]/65'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="lg:hidden p-2 text-[#F5F0E7]/75 hover:text-[#F5F0E7]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
