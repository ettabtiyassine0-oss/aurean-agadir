"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import WatercolorArt from "./WatercolorArt";
import { experiences } from "@/lib/content";

export default function Experiences() {
  return (
    <section id="experiences" className="bg-mist py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <Reveal className="text-center mb-12 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
            Curated Moments
          </p>
          <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-deep-ocean mb-7">
            Live the <em className="italic text-ocean">Agadir</em> Spirit
          </h2>
          <p className="text-[15px] leading-[1.85] text-ink-light font-light">
            From the roar of Atlantic surf to the silence of the Sahara at
            dawn — experiences designed to awaken every sense.
          </p>
        </Reveal>
      </div>

      {/* Full-bleed horizontal scroll, drag-enabled via Framer Motion */}
      <div className="pl-6 md:pl-14">
        <motion.div
          drag="x"
          dragConstraints={{ left: -1400, right: 0 }}
          dragElastic={0.08}
          className="flex gap-6 overflow-x-auto no-scrollbar pb-10 pt-5 cursor-grab active:cursor-grabbing"
        >
          {experiences.map((exp, i) => (
            <Reveal key={exp.id} delay={i * 0.08} className="flex-shrink-0">
              <ExperienceCard exp={exp} />
            </Reveal>
          ))}
          {/* Trailing spacer so last card isn't flush against viewport edge */}
          <div className="flex-shrink-0 w-1" />
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp }: { exp: (typeof experiences)[number] }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.4 }}
      className="group w-[280px] md:w-[340px] h-[420px] md:h-[480px] rounded-[28px] relative overflow-hidden"
    >
      <motion.div
        className="w-full h-full"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7 }}
      >
        <WatercolorArt variant={exp.artVariant} className="w-full h-full absolute inset-0" />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(14,58,95,0.9) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 30% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-[2]">
        <div className="text-[9px] tracking-[0.3em] uppercase text-turquoise mb-2.5">
          {exp.category}
        </div>
        <div className="font-display text-[26px] md:text-[30px] font-light leading-[1.1] mb-2.5 tracking-[-0.01em]">
          {exp.name}
        </div>
        <div className="text-[13px] text-white/60 leading-relaxed font-extralight">
          {exp.description}
        </div>
      </div>
    </motion.div>
  );
}
