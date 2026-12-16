import { asset } from '../lib/asset'

export function ChromeMoon() {
  return (
    <svg className="about-ornament__svg" viewBox="0 0 240 240" aria-hidden="true">
      <defs>
        <radialGradient id="about-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7ed1ff" stopOpacity=".42" />
          <stop offset="55%" stopColor="#315fff" stopOpacity=".14" />
          <stop offset="100%" stopColor="#315fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="about-moon-chrome" cx="28%" cy="20%" r="92%">
          <stop offset="0%" stopColor="#f7feff" />
          <stop offset="16%" stopColor="#c8f2ff" />
          <stop offset="36%" stopColor="#67bdff" />
          <stop offset="58%" stopColor="#1e54e8" />
          <stop offset="78%" stopColor="#071c68" />
          <stop offset="100%" stopColor="#02040f" />
        </radialGradient>
        <linearGradient id="about-moon-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9fcff" stopOpacity=".9" />
          <stop offset="48%" stopColor="#68c4ff" stopOpacity=".38" />
          <stop offset="100%" stopColor="#0b2a9e" stopOpacity=".08" />
        </linearGradient>
        <filter id="about-moon-blur">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <mask id="about-moon-cut">
          <rect width="240" height="240" fill="white" />
          <circle cx="154" cy="90" r="88" fill="black" />
        </mask>
      </defs>

      <circle cx="120" cy="120" r="108" fill="url(#about-moon-glow)" filter="url(#about-moon-blur)" />

      <g mask="url(#about-moon-cut)">
        <circle cx="120" cy="120" r="92" fill="url(#about-moon-chrome)" />
        <ellipse
          cx="70"
          cy="90"
          rx="34"
          ry="72"
          fill="white"
          opacity=".22"
          filter="url(#about-moon-blur)"
          transform="rotate(-32 70 90)"
        />
        <ellipse
          cx="82"
          cy="180"
          rx="52"
          ry="18"
          fill="#bdf3ff"
          opacity=".18"
          filter="url(#about-moon-blur)"
          transform="rotate(-22 82 180)"
        />
        <circle cx="120" cy="120" r="92" fill="none" stroke="url(#about-moon-rim)" strokeWidth="2" />
      </g>
    </svg>
  )
}

export function SparkBox() {
  return (
    <img
      className="about-ornament__img"
      src={asset('assets/img/ornament-box.webp')}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      aria-hidden="true"
    />
  )
}
