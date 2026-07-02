"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import WatercolorArt from "./WatercolorArt";
import { restaurants } from "@/lib/content";

export default function Gastronomy() {
  return (
    <section id="gastronomy" className="bg-ink py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <Reveal className="grid md:grid-cols-2 gap-10 md:gap-20 items-end mb-16 md:mb-20">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
              The Table
            </p>
            <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-white">
              Where Morocco
              <br />
              Nourishes the <em className="italic text-ocean">Soul</em>
            </h2>
          </div>
          <div>
            <p className="font-display text-lg italic text-sand leading-relaxed text-left md:text-right">
              &ldquo;To eat well in Agadir
              <br />
              is to understand Morocco&apos;s
              <br />
              most intimate language.&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {restaurants.map((r, i) => (
            <Reveal
              key={r.id}
              delay={i * 0.1}
              className={r.wide ? "md:col-span-2" : ""}
            >
              <RestaurantCard restaurant={r} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RestaurantCard({ restaurant }: { restaurant: (typeof restaurants)[number] }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5 }}
      className="group rounded-[20px] overflow-hidden relative cursor-pointer"
    >
      <div className={`relative overflow-hidden ${restaurant.wide ? "h-[300px] md:h-[380px]" : "h-[300px]"}`}>
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.7 }}
        >
          <WatercolorArt
            variant={restaurant.artVariant}
            className="w-full h-full absolute inset-0"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-7 text-white z-[2]">
          <div className="text-[9px] tracking-[0.3em] uppercase text-turquoise mb-2">
            {restaurant.cuisine}
          </div>
          <div className="font-display text-[26px] font-light tracking-[-0.01em] mb-1.5">
            {restaurant.name}
          </div>
          <div className="text-xs text-white/50 leading-snug">{restaurant.description}</div>
        </div>
      </div>
    </motion.div>
  );
}
