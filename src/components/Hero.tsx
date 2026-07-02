"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <video
  autoPlay
  muted
  loop
  playsInline
  className="absolute inset-0 w-full h-full object-cover -z-0"
>
  <source src="/hero-video.mp4" type="video/mp4" />
</video>

      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full relative bg-gradient-to-b from-deep-ocean/20 via-deep-ocean/40">
          <svg 
            className="absolute bottom-0 left-0 right-0 w-full" 
            height="200" 
            viewBox="0 0 1440 200" 
            preserveAspectRatio="none"
          >
            <path
              d="M0,100 C360,160 720,40 1080,100 C1260,130 1380,80 1440,100 L1440,200 L0,200 Z"
              fill="rgba(78,205,196,0.2)"
            >
              <animate
                attributeName="d"
                dur="8s"
                repeatCount="indefinite"
                values="M0,100 C360,160 720,40 1080,100 C1260,130 1380,80 1440,100 L1440,200 L0,200 Z;
                        M0,80 C240,140 600,20 960,90 C1200,140 1360,60 1440,80 L1440,200 L0,200 Z;
                        M0,100 C360,160 720,40 1080,100 C1260,130 1380,80 1440,100 L1440,200 L0,200 Z"
              />
            </path>
            <path
              d="M0,120 C480,60 960,180 1440,120 L1440,200 L0,200 Z"
              fill="rgba(78,205,196,0.12)"
            >
              <animate
                attributeName="d"
                dur="12s"
                repeatCount="indefinite"
                values="M0,120 C480,60 960,180 1440,120 L1440,200 L0,200 Z;
                        M0,140 C360,80 840,200 1440,140 L1440,200 L0,200 Z;
                        M0,120 C480,60 960,180 1440,120 L1440,200 L0,200 Z"
              />
            </path>
          </svg>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(2px 2px at 15% 25%, rgba(255,255,255,0.6) 0%, transparent 100%), radial-gradient(2px 2px at 45% 15%, rgba(255,255,255,0.4) 0%, transparent 100%), radial-gradient(1px 1px at 75% 30%, rgba(255,255,255,0.5) 0%, transparent 100%), radial-gradient(1px 1px at 35% 60%, rgba(255,255,255,0.3) 0%, transparent 100%), radial-gradient(2px 2px at 85% 20%, rgba(255,255,255,0.4) 0%, transparent 100%)",
            }}
          />
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[200px] h-[260px] border-2 border-white/[0.06] border-b-0 rounded-t-[50%_80%]" />
        </div>
      </div>

      {/* Watercolor blobs */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <div
          className="wc-blob animate-morphBlob"
          style={{ width: 700, height: 500, background: "#4ECDC4", top: -100, left: -150 }}
        />
        <div
          className="wc-blob animate-morphBlob"
          style={{
            width: 500,
            height: 600,
            background: "#E8956D",
            bottom: -100,
            right: -100,
            animationDelay: "-6s",
          }}
        />
        <div
          className="wc-blob animate-morphBlob"
          style={{
            width: 400,
            height: 400,
            background: "#E8D5B0",
            top: "40%",
            left: "50%",
            animationDelay: "-12s",
          }}
        />
      </div>

      {/* Gradient overlay for legibility */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 70%, rgba(78,205,196,0.22) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 20%, rgba(27,108,168,0.18) 0%, transparent 60%), linear-gradient(180deg, rgba(14,58,95,0.25) 0%, rgba(14,58,95,0.55) 100%)",
        }}
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-[3] text-center px-5 max-w-[900px]"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-[10px] tracking-[0.4em] uppercase text-white/65 mb-7"
        >
          Agadir · Atlantic Coast · Morocco
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="font-display text-[52px] sm:text-[68px] md:text-[90px] lg:text-[110px] font-light leading-[1.0] text-white tracking-[-0.01em] mb-8"
        >
          Where the Ocean
          <br />
          <em className="italic text-sand">Meets Serenity.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.0 }}
          className="text-sm tracking-[0.18em] uppercase text-white/70 mb-14 font-extralight"
        >
          A sanctuary crafted for those who seek beauty in stillness
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.3 }}
          className="flex gap-5 justify-center items-center flex-wrap"
        >
          <a
            href="#booking"
            className="inline-block py-4 px-11 bg-sunset text-white text-[11px] tracking-[0.22em] uppercase rounded-full border border-sunset transition-all duration-400 hover:bg-transparent hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(232,149,109,0.35)]"
          >
            Reserve Your Escape
          </a>
          <a
            href="#about"
            className="inline-block py-4 px-11 bg-transparent text-white text-[11px] tracking-[0.22em] uppercase rounded-full border border-white/40 transition-all duration-400 hover:bg-white/10 hover:-translate-y-0.5"
          >
            Discover the Resort
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2.5"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent animate-scrollPulse" />
      </motion.div>
    </section>
  );
}
