import Reveal from "./Reveal";
import WatercolorArt from "./WatercolorArt";
import { aboutStats } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="bg-mist py-24 md:py-32">
      <div className="max-w-[1280px] mx-auto px-6 md:px-14">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Image side */}
          <Reveal direction="left" className="relative">
            <div className="frame-organic-1 h-[360px] md:h-[560px] overflow-hidden relative bg-gradient-to-br from-turquoise via-ocean to-deep-ocean">
            <img 
  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" 
  alt="Agadir Ocean View" 
  className="absolute inset-0 w-full h-full object-cover"
/>
            </div>
            <div className="absolute -bottom-5 -right-6 w-[130px] h-[130px] bg-cream rounded-full flex flex-col items-center justify-center text-center p-4 shadow-[0_20px_60px_rgba(14,58,95,0.12)]">
              <span className="font-display text-lg text-deep-ocean leading-none">Est.</span>
              <span className="font-display text-[28px] -mt-1 text-deep-ocean leading-none">2019</span>
              <span className="text-[9px] tracking-[0.2em] uppercase text-sunset mt-1">Agadir</span>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right">
            <p className="text-[10px] tracking-[0.4em] uppercase text-sunset mb-5 font-light">
              Our Story
            </p>
            <div className="w-12 h-px bg-sunset mb-7" />
            <h2 className="font-display text-[36px] sm:text-[48px] md:text-[60px] font-light leading-[1.08] tracking-[-0.01em] text-deep-ocean mb-7">
              Born from the
              <br />
              Spirit of the <em className="italic text-ocean">Atlantic</em>
            </h2>
            <p className="text-[15px] leading-[1.85] text-ink-light max-w-[560px] font-light">
              Azurean Agadir is not simply a place to stay. It is a carefully
              woven encounter between the ancient spirit of Morocco and the
              eternal calm of the Atlantic coast — where time slows, and the
              soul finds its rhythm again.
            </p>
            <p className="text-[15px] leading-[1.85] text-ink-light max-w-[560px] font-light mt-5">
              Every detail, from the hand-painted zellige tiles to the whisper
              of jasmine through open corridors, reflects a singular devotion:
              to create a refuge of extraordinary beauty and absolute peace,
              nestled where the Souss plain meets the sea.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mt-12 pt-10 border-t border-deep-ocean/10">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="flex-1">
                  <div className="font-display text-[36px] md:text-[44px] font-light text-deep-ocean leading-none tracking-[-0.02em]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] tracking-[0.22em] uppercase text-sunset mt-1.5 font-light">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
