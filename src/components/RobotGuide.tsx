import React from 'react';

interface RobotGuideProps {
  x: number;
  y: number;
  label: string;
  message: string;
  onNext: () => void;
}

export const RobotGuide: React.FC<RobotGuideProps> = ({
  x,
  y,
  label,
  message,
  onNext,
}) => {
  return (
    <div
      style={{
        transform: `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`,
      }}
      className="no-print absolute top-0 left-0 z-30 pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-start">
        {/* Explanatory Speech Callout Bubble */}
        <div className="pointer-events-auto mb-2 max-w-[260px] sm:max-w-[290px] rounded-2xl bg-[#161a24] text-[#faf6ee] px-3.5 py-2.5 shadow-[0_18px_38px_-12px_rgba(22,26,36,0.45)] border border-[#e29b3b]/45">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#e29b3b] font-semibold">
              {label}
            </span>
            <button
              type="button"
              onClick={onNext}
              className="text-[10px] font-mono-tabular text-[#faf6ee]/80 hover:text-[#d96838] cursor-pointer underline underline-offset-2"
            >
              Next →
            </button>
          </div>
          <p className="text-xs leading-snug text-[#faf6ee]">{message}</p>
        </div>

        {/* Tiny Kid-Like Animated Cel-Shaded Explorer Robot SVG */}
        <div className="robot-bob flex items-center gap-2 ml-2">
          <svg
            width="52"
            height="62"
            viewBox="0 0 64 76"
            fill="none"
            aria-hidden="true"
            className="drop-shadow-[0_10px_14px_rgba(22,26,36,0.28)]"
          >
            {/* Glowing Antenna */}
            <line x1="32" y1="6" x2="32" y2="16" stroke="#161a24" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="6" r="4.5" fill="#d96838" stroke="#161a24" strokeWidth="1.5" />

            {/* Rounded Kid-Robot Head */}
            <rect
              x="12"
              y="16"
              width="40"
              height="26"
              rx="11"
              fill="#faf6ee"
              stroke="#161a24"
              strokeWidth="2.5"
            />

            {/* Expressive LED Visor Screen */}
            <rect x="17" y="21" width="30" height="15" rx="6" fill="#161a24" />
            {/* Blinking Happy Eyes */}
            <circle cx="25" cy="28.5" r="3" fill="#e29b3b" className="robot-eye" />
            <circle cx="39" cy="28.5" r="3" fill="#e29b3b" className="robot-eye" />
            {/* Cute Cheek Rosy Dots */}
            <circle cx="20.5" cy="32" r="1.4" fill="#d96838" opacity="0.85" />
            <circle cx="43.5" cy="32" r="1.4" fill="#d96838" opacity="0.85" />

            {/* Ear Headphones */}
            <rect x="7" y="24" width="5" height="10" rx="2.5" fill="#4a638d" stroke="#161a24" strokeWidth="1.8" />
            <rect x="52" y="24" width="5" height="10" rx="2.5" fill="#4a638d" stroke="#161a24" strokeWidth="1.8" />

            {/* Compact Torso */}
            <rect
              x="18"
              y="44"
              width="28"
              height="20"
              rx="7"
              fill="#4a638d"
              stroke="#161a24"
              strokeWidth="2.5"
            />
            {/* Chest Core Badge */}
            <circle cx="32" cy="54" r="4" fill="#e29b3b" stroke="#161a24" strokeWidth="1.5" />

            {/* Left Arm */}
            <path
              d="M17 48 C11 50 10 56 13 59"
              stroke="#161a24"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Waving Right Arm pointing at resume targets */}
            <g className="robot-arm-right">
              <path
                d="M47 48 C54 45 57 38 55 34"
                stroke="#161a24"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="55" cy="33" r="2.6" fill="#d96838" />
            </g>

            {/* Little Boots / Thruster Feet */}
            <rect x="21" y="64" width="8" height="7" rx="3.5" fill="#161a24" />
            <rect x="35" y="64" width="8" height="7" rx="3.5" fill="#161a24" />
          </svg>
        </div>
      </div>
    </div>
  );
};
