"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import WatercolorArt from "./WatercolorArt";
import { rooms } from "@/lib/content";

export default function Accommodations() {
  return (
    <section id="suites" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <Reveal className="text-center mb-16 md:mb-20 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
            Where You Rest
          </p>
          <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-deep-ocean mb-7">
            Suites & <em className="italic text-ocean">Villas</em>
          </h2>
          <p className="text-[15px] leading-[1.85] text-ink-light font-light">
            Each room is an intimate world — a canvas of organic textures,
            hand-crafted details, and uninterrupted ocean light.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {rooms.map((room, i) => (
            <Reveal key={room.id} delay={i * 0.1} className={room.featured ? "md:row-span-2" : ""}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomCard({ room }: { room: any }) {
  const imageUrl = room.title?.toLowerCase().includes('beach')
    ? "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    : room.title?.toLowerCase().includes('atlantic')
    ? "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
    : "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80";

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative rounded-3xl overflow-hidden cursor-pointer bg-neutral-900 group h-full"
    >
      <div className={`relative overflow-hidden ${room.featured ? "h-[320px] md:h-full md:min-h-[500px]" : "h-[320px]"}`}>
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={room.title} 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent mix-blend-multiply" />
        </div>

        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-white z-10">
          <span className="text-xs uppercase tracking-widest text-white/60 mb-2">{room.type}</span>
          <h3 className="font-serif text-2xl md:text-3xl mb-2">{room.title}</h3>
          <p className="text-sm text-white/80 mb-6 max-w-md">{room.description}</p>
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div>
              <span className="text-xs text-white/40 block">From</span>
              <span className="font-serif text-xl">{room.price}</span>
            </div>
            <button className="text-xs uppercase tracking-widest border-b border-white pb-1 group-hover:text-white/80 transition-colors">
              Explore Suite
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}