export default function MiloMascot({ mood = "happy", size = 38, className = "" }) {
  const isTiltedLeft = mood === "thinking" || mood === "curious";
  const isTiltedRight = mood === "confused";
  const isSleepy = mood === "sleepy";
  const isApologetic = mood === "apologetic";
  const isExcited = mood === "excited" || mood === "successful";
  const isPlayful = mood === "playful";

  const transform = isTiltedLeft
    ? "rotate(-6deg)"
    : isTiltedRight
      ? "rotate(6deg)"
      : isExcited
        ? "translateY(-1.5px) scale(1.03)"
        : "none";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-300 ${className}`}
      style={{ transform }}
    >
      <defs>
        <linearGradient id="miloFaceGrad" x1="12" y1="10" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E6F1FB" />
          <stop offset="100%" stopColor="#CCE2F6" />
        </linearGradient>
        <linearGradient id="miloEarGrad" x1="8" y1="14" x2="26" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6AAEE0" />
          <stop offset="100%" stopColor="#2E6DA0" />
        </linearGradient>
        <linearGradient id="miloGlassEdge" x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7FC3EF" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Soft Aura Ring */}
      <circle cx="32" cy="33" r="28" fill="#7FC3EF" fillOpacity={isExcited ? "0.22" : "0.14"} />

      {/* Floppy Left Ear */}
      <path
        d={
          isApologetic
            ? "M14 25 C8 32 7 44 13 48 C18 51 22 44 21 33 Z"
            : isExcited
              ? "M14 20 C6 26 6 38 12 42 C17 45 21 38 20 27 Z"
              : "M14 22 C7 29 7 41 13 45 C18 48 21 41 20 29 Z"
        }
        fill="url(#miloEarGrad)"
      />

      {/* Floppy Right Ear */}
      <path
        d={
          isApologetic
            ? "M50 25 C56 32 57 44 51 48 C46 51 42 44 43 33 Z"
            : mood === "curious"
              ? "M49 18 C57 21 58 34 52 39 C47 42 43 36 44 26 Z"
              : "M50 22 C57 29 57 41 51 45 C46 48 43 41 44 29 Z"
        }
        fill="url(#miloEarGrad)"
      />

      {/* Rounded Head */}
      <ellipse
        cx="32"
        cy="34"
        rx="18.5"
        ry="17"
        fill="url(#miloFaceGrad)"
        stroke="url(#miloGlassEdge)"
        strokeWidth="1.6"
      />

      {/* Specular Glass Forehead Sheen */}
      <path
        d="M21 22 C26 19 35 19 41 21"
        stroke="#FFFFFF"
        strokeOpacity="0.78"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Forehead Glass Patch */}
      <ellipse cx="25" cy="28" rx="5.5" ry="4.5" fill="#9FD3F7" fillOpacity="0.34" />

      {/* Expressive Eyes */}
      {isSleepy ? (
        <>
          <path d="M21 31 Q24.5 34 28 31" stroke="#18344E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M36 31 Q39.5 34 43 31" stroke="#18344E" strokeWidth="2.2" strokeLinecap="round" />
          <text x="48" y="18" fill="#5A9DD1" fontSize="8" fontWeight="700">z</text>
        </>
      ) : isExcited ? (
        <>
          <path d="M21.5 32 Q24.8 27.5 28 32" stroke="#18344E" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M36 32 Q39.2 27.5 42.5 32" stroke="#18344E" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="19" cy="36.5" r="2.2" fill="#F59E0B" fillOpacity="0.35" />
          <circle cx="45" cy="36.5" r="2.2" fill="#F59E0B" fillOpacity="0.35" />
        </>
      ) : isPlayful ? (
        <>
          <circle cx="24.5" cy="31" r="2.6" fill="#18344E" />
          <circle cx="25.3" cy="30.1" r="0.9" fill="#FFFFFF" />
          <path d="M36.2 31.5 Q39.5 28.5 42.8 31.5" stroke="#18344E" strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <g className="milo-eye-blink">
          <circle cx="24.5" cy={mood === "thinking" ? 29.8 : 31} r="2.7" fill="#18344E" />
          <circle cx="25.4" cy={mood === "thinking" ? 28.9 : 30.1} r="0.95" fill="#FFFFFF" />
          <circle cx="39.5" cy={mood === "thinking" ? 29.8 : 31} r="2.7" fill="#18344E" />
          <circle cx="40.4" cy={mood === "thinking" ? 28.9 : 30.1} r="0.95" fill="#FFFFFF" />
        </g>
      )}

      {/* Brows for nuanced moods */}
      {isApologetic && (
        <>
          <path d="M21 26.5 L27 25" stroke="#2D5A82" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M43 26.5 L37 25" stroke="#2D5A82" strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
      {(mood === "curious" || mood === "confused") && (
        <path d="M36 25.5 Q39.5 23.5 43 25.5" stroke="#2D5A82" strokeWidth="1.6" strokeLinecap="round" />
      )}

      {/* Nose & Friendly Mouth */}
      <ellipse cx="32" cy="36" rx="3.2" ry="2.3" fill="#1E4263" />
      <ellipse cx="31.3" cy="35.3" rx="0.9" ry="0.55" fill="#FFFFFF" fillOpacity="0.65" />

      {isApologetic || mood === "confused" ? (
        <path d="M28.5 41.5 Q32 39.5 35.5 41.5" stroke="#1E4263" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M27.5 39.8 Q32 44.2 36.5 39.8" stroke="#1E4263" strokeWidth="1.9" strokeLinecap="round" />
      )}

      {/* Glass Collar & Spark Tag */}
      <path d="M21 48.8 Q32 53 43 48.8" stroke="#3B82B8" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="32" cy="52.4" r="2.6" fill="#7FC3EF" stroke="#FFFFFF" strokeWidth="1" />

      {/* Thinking dots bubble */}
      {mood === "thinking" && (
        <g>
          <circle cx="49" cy="14" r="1.6" fill="#7FC3EF" />
          <circle cx="53.5" cy="11.5" r="2.1" fill="#7FC3EF" />
        </g>
      )}
    </svg>
  );
}
