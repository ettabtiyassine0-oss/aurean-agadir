interface WatercolorArtProps {
  variant:
    | "coastline"
    | "ocean-suite"
    | "garden-villa"
    | "sunset-suite"
    | "royal-villa"
    | "hammam"
    | "surf"
    | "camel"
    | "desert-camp"
    | "medina"
    | "yoga"
    | "beachfront-restaurant"
    | "rooftop-restaurant"
    | "garden-restaurant";
  className?: string;
}

/**
 * Hand-built SVG "watercolor" illustrations used as art direction placeholders
 * until the client supplies real resort photography. Each variant paints a
 * loose, painterly scene using soft gradients and translucent shapes rather
 * than literal photo content — intentionally illustrative, never claiming to
 * be a photograph of the real property.
 */
export default function WatercolorArt({ variant, className = "" }: WatercolorArtProps) {
  const scenes: Record<WatercolorArtProps["variant"], JSX.Element> = {
    coastline: (
      <svg viewBox="0 0 400 560" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="sunGrad" cx="70%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#E8956D" stopOpacity="0.7" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="oceanGrad" cx="30%" cy="80%" r="70%">
            <stop offset="0%" stopColor="#4ECDC4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0E3A5F" stopOpacity="0.8" />
          </radialGradient>
        </defs>
        <rect width="400" height="560" fill="url(#oceanGrad)" />
        <rect width="400" height="560" fill="url(#sunGrad)" />
        <ellipse cx="200" cy="420" rx="220" ry="40" fill="#E8D5B0" opacity="0.4" />
        <line x1="100" y1="560" x2="110" y2="300" stroke="#2D5A3D" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        <ellipse cx="90" cy="300" rx="40" ry="18" fill="#4A7C59" opacity="0.5" transform="rotate(-15 90 300)" />
        <ellipse cx="130" cy="295" rx="45" ry="16" fill="#4A7C59" opacity="0.4" transform="rotate(10 130 295)" />
        <ellipse cx="70" cy="305" rx="38" ry="14" fill="#4A7C59" opacity="0.35" transform="rotate(-25 70 305)" />
        <path d="M0,380 Q100,360 200,380 Q300,400 400,380 L400,420 Q300,440 200,420 Q100,400 0,420 Z" fill="#4ECDC4" opacity="0.25" />
        <path d="M0,400 Q120,380 240,400 Q320,415 400,395 L400,430 Q320,445 240,430 Q120,410 0,430 Z" fill="#1B6CA8" opacity="0.3" />
        <rect x="220" y="340" width="80" height="90" fill="rgba(255,255,255,0.12)" rx="4" />
        <rect x="240" y="300" width="40" height="50" fill="rgba(255,255,255,0.08)" rx="4" />
        <path d="M250,330 Q260,315 270,330 L270,345 L250,345 Z" fill="rgba(232,149,109,0.3)" />
        <circle cx="280" cy="80" r="1.5" fill="white" opacity="0.7" />
        <circle cx="340" cy="120" r="1" fill="white" opacity="0.5" />
        <circle cx="60" cy="140" r="1.5" fill="white" opacity="0.6" />
      </svg>
    ),
    "ocean-suite": (
      <svg viewBox="0 0 400 320" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="osGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0E3A5F" />
            <stop offset="40%" stopColor="#1B6CA8" />
            <stop offset="80%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#E8D5B0" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#osGrad)" />
        <radialGradient id="osOverlay1" cx="20%" cy="80%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.08" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <rect width="400" height="320" fill="url(#osOverlay1)" />
      </svg>
    ),
    "garden-villa": (
      <svg viewBox="0 0 400 320" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="gvGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A7C59" />
            <stop offset="40%" stopColor="#2D5A3D" />
            <stop offset="80%" stopColor="#E8D5B0" />
            <stop offset="100%" stopColor="#FDFAF6" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#gvGrad)" />
      </svg>
    ),
    "sunset-suite": (
      <svg viewBox="0 0 400 320" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="ssGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4694A" />
            <stop offset="40%" stopColor="#E8956D" />
            <stop offset="70%" stopColor="#E8D5B0" />
            <stop offset="100%" stopColor="#1B6CA8" />
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#ssGrad)" />
      </svg>
    ),
    "royal-villa": (
      <svg viewBox="0 0 400 700" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rvGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0E3A5F" />
            <stop offset="30%" stopColor="#4ECDC4" />
            <stop offset="70%" stopColor="#E8956D" />
            <stop offset="100%" stopColor="#E8D5B0" />
          </linearGradient>
        </defs>
        <rect width="400" height="700" fill="url(#rvGrad)" />
        <circle cx="200" cy="200" r="120" fill="rgba(255,255,255,0.08)" />
        <ellipse cx="200" cy="500" rx="180" ry="60" fill="rgba(78,205,196,0.15)" />
        <path d="M100,300 Q200,250 300,300 Q250,350 200,340 Q150,350 100,300Z" fill="rgba(255,255,255,0.06)" />
      </svg>
    ),
    hammam: (
      <svg viewBox="0 0 300 440" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="hmGrad" cx="40%" cy="60%" r="60%">
            <stop offset="0%" stopColor="#4ECDC4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0E3A5F" stopOpacity="0.9" />
          </radialGradient>
        </defs>
        <rect width="300" height="440" fill="url(#hmGrad)" />
        <circle cx="150" cy="180" r="80" fill="rgba(255,255,255,0.05)" />
        <circle cx="150" cy="180" r="50" fill="rgba(255,255,255,0.04)" />
        <path d="M90,350 Q95,320 90,290" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M110,360 Q115,325 110,295" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M130,355 Q135,330 130,305" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="40" y="40" width="220" height="180" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="40" y1="100" x2="260" y2="100" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1="40" y1="160" x2="260" y2="160" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1="120" y1="40" x2="120" y2="220" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        <line x1="180" y1="40" x2="180" y2="220" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      </svg>
    ),
    surf: (
      <svg viewBox="0 0 340 480" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="surfGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B6CA8" />
            <stop offset="50%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#E8D5B0" />
          </linearGradient>
        </defs>
        <rect width="340" height="480" fill="url(#surfGrad)" />
        <path d="M0,280 C80,240 160,300 340,260 L340,480 L0,480 Z" fill="rgba(78,205,196,0.3)" />
        <path d="M0,300 C120,265 220,320 340,280 L340,480 L0,480 Z" fill="rgba(27,108,168,0.4)" />
        <ellipse cx="200" cy="270" rx="6" ry="16" fill="rgba(255,255,255,0.4)" transform="rotate(20 200 270)" />
        <ellipse cx="200" cy="255" rx="8" ry="8" fill="rgba(255,255,255,0.35)" />
        <line x1="180" y1="285" x2="220" y2="280" stroke="rgba(255,255,255,0.3)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    camel: (
      <svg viewBox="0 0 340 480" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="camelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4B483" />
            <stop offset="50%" stopColor="#C4694A" />
            <stop offset="100%" stopColor="#0E3A5F" />
          </linearGradient>
        </defs>
        <rect width="340" height="480" fill="url(#camelGrad)" />
        <ellipse cx="170" cy="420" rx="200" ry="30" fill="rgba(212,180,131,0.4)" />
        <path
          d="M100,280 Q110,240 130,240 Q150,240 155,260 Q160,245 180,242 Q200,240 205,260 Q220,250 230,270 L240,320 L220,320 L215,380 L195,380 L190,320 L155,320 L150,380 L130,380 L125,320 L100,320 Z"
          fill="rgba(196,105,74,0.35)"
        />
        <path d="M0,350 Q170,300 340,360 L340,480 L0,480 Z" fill="rgba(212,180,131,0.35)" />
        <path d="M0,380 Q100,350 340,390 L340,480 L0,480 Z" fill="rgba(228,213,176,0.4)" />
      </svg>
    ),
    "desert-camp": (
      <svg viewBox="0 0 340 480" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="dcGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E3A5F" />
            <stop offset="40%" stopColor="#E8956D" />
            <stop offset="100%" stopColor="#E8D5B0" />
          </linearGradient>
        </defs>
        <rect width="340" height="480" fill="url(#dcGrad)" />
        <circle cx="80" cy="100" r="60" fill="rgba(232,149,109,0.4)" />
        <path d="M0,300 Q85,260 170,290 Q255,320 340,270 L340,480 L0,480 Z" fill="rgba(212,180,131,0.4)" />
        <path d="M0,340 Q120,310 240,340 Q300,355 340,325 L340,480 L0,480 Z" fill="rgba(228,213,176,0.5)" />
        <path d="M130,290 L170,220 L210,290 Z" fill="rgba(255,255,255,0.08)" />
        <path d="M150,290 L170,230 L190,290 Z" fill="rgba(255,255,255,0.05)" />
      </svg>
    ),
    medina: (
      <svg viewBox="0 0 340 480" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="medGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E3A5F" />
            <stop offset="50%" stopColor="#C4694A" />
            <stop offset="100%" stopColor="#E8D5B0" />
          </linearGradient>
        </defs>
        <rect width="340" height="480" fill="url(#medGrad)" />
        <path d="M100,150 Q170,80 240,150 L240,300 L100,300 Z" fill="rgba(255,255,255,0.06)" />
        <path d="M110,160 Q170,95 230,160 L230,290 L110,290 Z" fill="rgba(232,149,109,0.1)" />
        <polygon points="170,200 180,225 205,225 185,240 193,265 170,250 147,265 155,240 135,225 160,225" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <path d="M0,380 Q170,360 340,380 L340,480 L0,480 Z" fill="rgba(196,105,74,0.3)" />
      </svg>
    ),
    yoga: (
      <svg viewBox="0 0 340 480" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="yogaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A7C59" />
            <stop offset="50%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#1B6CA8" />
          </linearGradient>
        </defs>
        <rect width="340" height="480" fill="url(#yogaGrad)" />
        <circle cx="170" cy="120" r="50" fill="rgba(232,213,176,0.2)" />
        <circle cx="170" cy="120" r="30" fill="rgba(232,213,176,0.25)" />
        <circle cx="170" cy="230" r="18" fill="rgba(255,255,255,0.2)" />
        <line x1="170" y1="248" x2="170" y2="310" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
        <line x1="145" y1="270" x2="195" y2="270" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
        <line x1="170" y1="310" x2="145" y2="355" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
        <line x1="170" y1="310" x2="195" y2="355" stroke="rgba(255,255,255,0.2)" strokeWidth="3" strokeLinecap="round" />
        <path d="M0,380 Q170,365 340,380 L340,480 L0,480 Z" fill="rgba(78,205,196,0.25)" />
      </svg>
    ),
    "beachfront-restaurant": (
      <svg viewBox="0 0 700 380" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="brGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8956D" />
            <stop offset="50%" stopColor="#1B6CA8" />
            <stop offset="100%" stopColor="#0E3A5F" />
          </linearGradient>
        </defs>
        <rect width="700" height="380" fill="url(#brGrad)" />
        <path d="M0,220 Q175,190 350,220 Q525,250 700,210 L700,380 L0,380 Z" fill="rgba(78,205,196,0.3)" />
        <path d="M0,240 Q200,215 400,240 Q550,260 700,230 L700,380 L0,380 Z" fill="rgba(27,108,168,0.35)" />
        <ellipse cx="350" cy="180" rx="80" ry="25" fill="rgba(255,255,255,0.07)" />
        <rect x="330" y="145" width="4" height="40" fill="rgba(255,255,255,0.1)" rx="2" />
        <circle cx="332" cy="140" r="10" fill="rgba(232,149,109,0.3)" />
        <line x1="100" y1="380" x2="120" y2="160" stroke="#2D5A3D" strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        <ellipse cx="100" cy="160" rx="55" ry="20" fill="#4A7C59" opacity="0.3" transform="rotate(-20 100 160)" />
        <circle cx="600" cy="80" r="80" fill="rgba(232,149,109,0.15)" />
        <circle cx="600" cy="80" r="50" fill="rgba(232,149,109,0.12)" />
      </svg>
    ),
    "rooftop-restaurant": (
      <svg viewBox="0 0 300 300" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rrGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E3A5F" />
            <stop offset="60%" stopColor="#1B6CA8" />
            <stop offset="100%" stopColor="#E8956D" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#rrGrad)" />
        <circle cx="150" cy="120" r="80" fill="rgba(232,149,109,0.2)" />
        <path d="M0,200 Q150,170 300,200 L300,300 L0,300 Z" fill="rgba(27,108,168,0.3)" />
        <rect x="40" y="160" width="20" height="40" fill="rgba(255,255,255,0.06)" />
        <rect x="70" y="150" width="25" height="50" fill="rgba(255,255,255,0.05)" />
        <rect x="110" y="155" width="18" height="45" fill="rgba(255,255,255,0.06)" />
        <rect x="200" y="148" width="30" height="52" fill="rgba(255,255,255,0.05)" />
        <rect x="240" y="160" width="22" height="40" fill="rgba(255,255,255,0.06)" />
      </svg>
    ),
    "garden-restaurant": (
      <svg viewBox="0 0 300 300" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="grGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A7C59" />
            <stop offset="60%" stopColor="#D4B483" />
            <stop offset="100%" stopColor="#E8956D" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#grGrad)" />
        <circle cx="60" cy="100" r="55" fill="rgba(74,124,89,0.35)" />
        <circle cx="240" cy="80" r="65" fill="rgba(45,90,61,0.3)" />
        <circle cx="150" cy="130" r="45" fill="rgba(74,124,89,0.25)" />
        <circle cx="150" cy="220" r="30" fill="rgba(78,205,196,0.2)" />
        <circle cx="150" cy="220" r="15" fill="rgba(78,205,196,0.15)" />
        <path d="M140,205 Q150,185 160,205" stroke="rgba(78,205,196,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  };

  return scenes[variant];
}
