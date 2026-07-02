interface WaveDividerProps {
  fromColor: string;
  toColor?: string;
  flip?: boolean;
}

/**
 * A soft organic wave used as a transition between sections, in place of a
 * hard horizontal edge. fromColor fills the wave shape itself; toColor (or
 * the parent's background, if omitted) shows through behind it.
 */
export default function WaveDivider({ fromColor, toColor, flip = false }: WaveDividerProps) {
  return (
    <div className={`w-full overflow-hidden leading-[0] relative ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-[70px] w-full block">
        {toColor && (
          <path
            d="M0,80 C360,20 720,80 1080,30 C1260,10 1380,60 1440,40 L1440,0 L0,0 Z"
            fill={toColor}
            opacity="0.3"
          />
        )}
        <path d="M0,40 C240,80 720,0 1440,60 L1440,0 L0,0 Z" fill={fromColor} />
      </svg>
    </div>
  );
}
