"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import WatercolorArt from "./WatercolorArt";
import { wellnessRituals } from "@/lib/content";

export default function Wellness() {
  return (
    <section id="wellness" className="bg-deep-ocean text-white py-24 md:py-32 relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="wc-blob"
          style={{
            width: 800,
            height: 600,
            background: "#4ECDC4",
            top: -200,
            right: -200,
            filter: "blur(100px)",
            opacity: 0.08,
          }}
        />
        <div
          className="wc-blob"
          style={{
            width: 600,
            height: 800,
            background: "#E8956D",
            bottom: -200,
            left: -100,
            filter: "blur(100px)",
            opacity: 0.08,
          }}
        />
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] w-[600px] h-[600px]"
          viewBox="0 0 400 400"
        >
          <polygon points="200,10 390,390 10,390" stroke="white" strokeWidth="1" fill="none" />
          <polygon points="200,390 10,10 390,10" stroke="white" strokeWidth="1" fill="none" />
          <circle cx="200" cy="200" r="150" stroke="white" strokeWidth="1" fill="none" />
          <circle cx="200" cy="200" r="100" strokeWidth="0.5" stroke="white" fill="none" />
        </svg>
      </div><div className="relative w-full h-[500px] rounded-3xl overflow-hidden">
  <img
    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80"
    alt="The Art of Deep Rest"
    className="absolute inset-0 w-full h-full object-cover"
  />
</div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-14 relative z-[1]">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-center">
          <Reveal direction="left">
            <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
              Soul & Body
            </p>
            <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-white mb-7">
              The Art of
              <br />
              <em className="italic text-ocean">Deep Rest</em>
            </h2>
            <p className="text-[15px] leading-[1.85] text-white/65 max-w-[560px] font-light">
              Rooted in centuries of Moroccan healing tradition, our spa
              offers a sanctuary within a sanctuary — where the hammam&apos;s
              steam, the argan oil&apos;s warmth, and the sound of the ocean
              conspire to restore you completely.
            </p>

            <div className="mt-12 flex flex-col">
              {wellnessRituals.map((ritual, i) => (
                <motion.div
                  key={ritual.number}
                  whileHover={{ paddingLeft: 12 }}
                  transition={{ duration: 0.3 }}
                  className={`group flex items-start gap-6 py-7 border-b border-white/[0.08] cursor-pointer ${
                    i === 0 ? "border-t border-white/[0.08]" : ""
                  }`}
                >
                  <span className="font-display text-sm text-white/25 min-w-[32px] pt-0.5 transition-colors group-hover:text-turquoise">
                    {ritual.number}
                  </span>
                  <div className="flex-1">
                    <div className="font-display text-[22px] font-light text-white tracking-[-0.01em] mb-1.5 transition-colors group-hover:text-sand">
                      {ritual.name}
                    </div>
                    <div className="text-[13px] text-white/45 leading-relaxed font-extralight">
                      {ritual.description}
                    </div>
                  </div>
                  <span className="text-lg text-white/20 pt-1 transition-all group-hover:text-turquoise group-hover:translate-x-1">
                    →
                  </span>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" className="relative">
            <div className="relative h-[420px] md:h-[580px]">
              <motion.div
                animate={{ y: [0, -12, -6, 0], rotate: [0, 3, -2, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-[75%] h-[300px] md:h-[440px] absolute top-0 right-0 overflow-hidden"
                style={{ borderRadius: "50% 50% 30% 70% / 40% 40% 60% 60%" }}
              >
                <WatercolorArt variant="hammam" className="w-full h-full absolute inset-0" />
              </motion.div>

              <div
                className="w-[55%] h-[200px] md:h-[280px] absolute bottom-5 left-0 overflow-hidden"
                style={{ borderRadius: "70% 30% 60% 40% / 50% 50% 50% 50%" }}
              >
                <svg viewBox="0 0 200 280" className="w-full h-full absolute inset-0">
                  <rect width="200" height="280" fill="rgba(200,100,70,0.4)" />
                  <ellipse cx="100" cy="140" rx="80" ry="60" fill="rgba(255,200,100,0.15)" />
                  <path
                    d="M20,220 Q100,180 180,220"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] rounded-3xl py-5 px-7 text-center z-[3]">
                <div className="font-display text-[44px] text-sand font-light leading-none">98%</div>
                <div className="text-[9px] tracking-[0.25em] uppercase text-white/50 mt-1">
                  Guest Satisfaction
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
