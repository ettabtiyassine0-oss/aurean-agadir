"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";

function StarIcon() {
  return (
    <div
      className="w-3.5 h-3.5 bg-sunset"
      style={{
        clipPath:
          "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
      }}
    />
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
            Guest Voices
          </p>
          <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-deep-ocean">
            Words from Those
            <br />
            Who <em className="italic text-ocean">Stayed</em>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="group bg-mist rounded-3xl py-10 px-9 relative overflow-hidden h-full"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-turquoise to-sunset rounded-t-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="font-display text-[80px] text-deep-ocean/[0.06] leading-none absolute top-4 right-6">
                  &rdquo;
                </div>

                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <StarIcon key={idx} />
                  ))}
                </div>

                <p className="font-display text-[19px] italic leading-[1.7] text-ink mb-8 relative z-[1]">
                  {t.text}
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-display text-lg text-white font-light flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.accentFrom}, ${t.accentTo})`,
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-[13px] font-normal text-ink tracking-wide">
                      {t.author}
                    </div>
                    <div className="text-[11px] text-sunset tracking-wider mt-0.5 font-extralight">
                      {t.origin}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
