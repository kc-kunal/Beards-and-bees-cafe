import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Minus, Plus, X } from 'lucide-react';
import { CAFE_INFO, GALLERY_PHOTOS } from '../data/cafeData';

const FILTERS = ['All', 'Space', 'Kitchen', 'Drinks'];

const CAFE_FAQS = [
  {
    q: 'Is Birds & Bees Cafeto 100% pure vegetarian?',
    a: 'Yes. Across Indore dining listings, Birds & Bees Cafeto operates as a 100% pure vegetarian garden cafe serving pizzas, pastas, club sandwiches, snacks, coffee, shakes, and mocktails.',
  },
  {
    q: 'Where is Birds & Bees Cafeto located in Indore?',
    a: `Listed at ${CAFE_INFO.address}, near Phooti Kothi Circle and Gumasta Nagar in western Indore.`,
  },
  {
    q: 'What are the cafe timings and contact details?',
    a: `Public listings indicate ${CAFE_INFO.hours} and contact number ${CAFE_INFO.phone}. We recommend confirming late-evening hours or table availability directly with the cafe.`,
  },
  {
    q: 'What is the ambience and average cost for two?',
    a: `It features a leafy open-air garden courtyard with white picket accents, wooden tables, and warm evening lights—frequently visited for casual hangouts, coffee catch-ups, and celebrations, with an approximate spend of ${CAFE_INFO.avgCost}.`,
  },
];

export default function GallerySection() {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section id="gallery" className="relative">
      {/* Mineral Stone Asymmetric Visual Journal (#C4C5BF) */}
      <div className="bg-[#C4C5BF] text-[#212529] py-16 sm:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-8 sm:pb-12">
            <div>
              <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#525445] font-semibold mb-2">
                04 / Visual Journal
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#212529]">
                Spaces &amp;{' '}
                <span className="italic text-[#525445]">Atmosphere</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-[11px] sm:text-xs uppercase tracking-[0.16em] transition-colors ${
                    filter === cat
                      ? 'bg-[#212529] text-[#F5F0E7] font-semibold'
                      : 'bg-[#D4DCDB]/80 text-[#212529]/80 hover:bg-[#EEF1EE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-5 auto-rows-[175px] sm:auto-rows-[240px] md:auto-rows-[280px]"
          >
            <AnimatePresence>
              {visiblePhotos.map((photo, index) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: index * 0.03 }}
                  onClick={() => setActiveIndex(index)}
                  data-cursor="OPEN"
                  className={`group relative overflow-hidden rounded-2xl bg-[#B8BEB3] shadow-[0_14px_34px_rgba(33,37,41,0.1)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#525445] ${
                    filter === 'All'
                      ? `${photo.id === 'gal-1' || photo.id === 'gal-9' ? 'col-span-2 md:col-span-5' : 'col-span-1'} ${photo.span}`
                      : 'col-span-1 md:col-span-4 md:row-span-1'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181D1C]/85 via-[#181D1C]/10 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#F5F0E7]/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-3.5 h-3.5 text-[#212529]" />
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4">
                    <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-[#D9B68C]">
                      {photo.category}
                    </span>
                    <span className="block font-serif-display text-sm sm:text-xl text-[#F5F0E7] mt-0.5 leading-tight">
                      {photo.title}
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Petralithe-Style "Your questions" Minimal FAQ Accordion (#D4DCDB) */}
      <div id="faq" className="bg-[#D4DCDB] text-[#212529] py-16 sm:py-24 border-t border-[#212529]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <div className="text-center space-y-2 mb-10 sm:mb-12">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#525445] font-semibold">
              Good to Know
            </p>
            <h3 className="font-serif-display text-3xl sm:text-5xl text-[#212529]">
              Your questions
            </h3>
          </div>

          <div className="divide-y divide-[#212529]/15 border-y border-[#212529]/15">
            {CAFE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif-display text-xl sm:text-2xl text-[#212529]">
                      {item.q}
                    </span>
                    <span className="shrink-0 w-7 h-7 rounded-full border border-[#212529]/25 flex items-center justify-center text-[#212529]">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs sm:text-sm text-[#212529]/75 leading-relaxed pt-3 pr-8">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#101312]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-5 right-5 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#181D1C] transition-colors"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                );
              }}
              className="hidden sm:flex absolute left-6 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#181D1C] transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-4"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-2xl"
              />
              <div className="text-center space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D9B68C]">
                  {activePhoto.category} • {activeIndex + 1} / {visiblePhotos.length}
                </p>
                <p className="font-serif-display text-xl sm:text-2xl text-[#F5F0E7]">
                  {activePhoto.title}
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length
                    );
                  }}
                  className="p-2.5 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
                  }}
                  className="p-2.5 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((prev) => (prev + 1) % visiblePhotos.length);
              }}
              className="hidden sm:flex absolute right-6 p-3 border border-[#F5F0E7]/25 text-[#F5F0E7] hover:bg-[#F5F0E7] hover:text-[#181D1C] transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
