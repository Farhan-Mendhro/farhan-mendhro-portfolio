// Animated secure-cloud emblem (ported from the Synopsis frontend, recoloured red).
// All motion is CSS (see styles/index.css), so it never blocks rendering.
export default function SecureCloud() {
  return (
    <div className="sc">
      <svg viewBox="0 0 420 360" className="sc-svg" role="img" aria-label="Animated secure cloud with shield" width="420" height="360">
        <defs>
          <filter id="scGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="scBg" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#D90429" stopOpacity=".28" />
            <stop offset="1" stopColor="#D90429" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="scStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF4D63" />
            <stop offset="1" stopColor="#D90429" />
          </linearGradient>
        </defs>
        <ellipse className="sc-aura" cx="210" cy="175" rx="190" ry="160" fill="url(#scBg)" />
        <circle className="sc-ring r1" cx="212" cy="185" r="60" />
        <circle className="sc-ring r2" cx="212" cy="185" r="60" />
        <g className="sc-circuit" fill="none" stroke="#D90429" strokeWidth="1.5">
          <path d="M150 240 V282 H100" /><path d="M212 240 V300" /><path d="M275 240 V282 H325" />
          <circle cx="100" cy="282" r="4" fill="#FF4D63" stroke="none" />
          <circle cx="212" cy="300" r="4" fill="#FF4D63" stroke="none" />
          <circle cx="325" cy="282" r="4" fill="#FF4D63" stroke="none" />
        </g>
        <path className="sc-cloud" filter="url(#scGlow)" d="M120 240 C70 240 50 205 70 175 C80 150 110 140 135 148 C145 105 190 80 235 95 C265 105 285 125 290 150 C335 145 365 175 355 210 C348 232 325 240 305 240 Z" fill="rgba(217,4,41,.06)" stroke="url(#scStroke)" strokeWidth="3" strokeLinejoin="round" />
        <g className="sc-shield" filter="url(#scGlow)">
          <path d="M212 140 L252 154 V190 C252 214 236 228 212 238 C188 228 172 214 172 190 V154 Z" fill="rgba(217,4,41,.10)" stroke="#D90429" strokeWidth="2.4" strokeLinejoin="round" />
          <path className="sc-check" d="M194 190 L208 204 L232 174" fill="none" stroke="#D90429" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g className="sc-orbit"><circle cx="212" cy="35" r="4.5" fill="#FF4D63" filter="url(#scGlow)" /><circle cx="212" cy="335" r="3" fill="#D90429" /></g>
        <g className="sc-orbit rev"><circle cx="40" cy="185" r="3.5" fill="#D90429" filter="url(#scGlow)" /><circle cx="384" cy="185" r="3" fill="#FF4D63" /></g>
      </svg>
    </div>
  );
}
