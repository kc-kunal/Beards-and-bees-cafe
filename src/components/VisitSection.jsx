import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_INFO, REAL_IMAGES } from '../data/cafeData';

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="relative bg-[#C4C5BF] text-[#212529] py-16 sm:py-24 lg:py-28 border-t border-[#212529]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch">
        {/* Left: Rounded Garden Photo & Structured Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col justify-between space-y-6 sm:space-y-8"
        >
          <div className="space-y-3 sm:space-y-4">
            <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#525445] font-semibold">
              05 / Visit Birds &amp; Bees
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#212529]">
              Find Us in{' '}
              <span className="italic text-[#525445]">Scheme 71</span>
            </h2>
            <p className="text-sm sm:text-base text-[#212529]/78 max-w-lg leading-relaxed">
              Near Phooti Kothi Circle &amp; Gumasta Nagar in Indore—drop by for pure-veg
              comfort plates, thick shakes, and open-air evening conversations.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#B8BEB3] shadow-[0_18px_44px_rgba(33,37,41,0.12)] aspect-[16/7]">
            <img
              src={REAL_IMAGES.exterior.src}
              alt={REAL_IMAGES.exterior.alt}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-[#212529]/85 text-[#F5F0E7] text-[10px] uppercase tracking-[0.2em]">
              Garden Patio Vibe • Scheme 71, Indore
            </div>
          </div>

          <div className="border-t border-[#212529]/15 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#525445] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Listed Address</span>
              </p>
              <address className="not-italic text-sm text-[#212529] leading-relaxed font-medium">
                {CAFE_INFO.name}
                <br />
                Shop No. 14, 1st Floor, Orange Square,
                <br />
                Scheme No. 71, Phooti Kothi Circle,
                <br />
                Indore, Madhya Pradesh 452009
              </address>
            </div>

            <div className="flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#525445] font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Listed Hours</span>
                  </p>
                  <p className="text-xs text-[#212529]/80 mt-1 leading-relaxed">
                    {CAFE_INFO.hours}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#525445] font-semibold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Direct Line</span>
                  </p>
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-block text-xs text-[#212529] underline decoration-[#525445]/50 hover:text-[#525445] font-medium mt-1"
                  >
                    {CAFE_INFO.phone}
                  </a>
                </div>
              </div>

              <a
                href={CAFE_INFO.googleMapsQuery}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GO"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#525445] hover:bg-[#3f4135] text-[#F5F0E7] text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#D9B68C]" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Rounded Interactive Map */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="relative flex-1 min-h-[290px] sm:min-h-[380px] lg:min-h-[540px] rounded-2xl bg-[#B8BEB3] shadow-[0_24px_60px_rgba(33,37,41,0.14)] overflow-hidden">
            <iframe
              title="Birds & Bees Cafeto Scheme 71 Indore Map"
              src={CAFE_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[290px] sm:min-h-[380px] lg:min-h-[540px] border-0 grayscale-[20%] contrast-[1.03]"
              allowFullScreen
            />
            <div className="pointer-events-none absolute top-4 left-4 px-3.5 py-2 rounded-md bg-[#212529]/88 text-[#F5F0E7] text-[10px] uppercase tracking-[0.2em]">
              Scheme No. 71 • Phooti Kothi Circle, Indore
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
