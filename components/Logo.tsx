export function Logo({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      role="img"
      aria-labelledby="logosynthesis"
    >
      <title id="logosynthesis">Φωτοσύνθεση σήμα</title>
      <defs>
        <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#62ff8e" />
          <stop offset="55%" stopColor="#89ffbd" />
          <stop offset="100%" stopColor="#c1ffd9" />
        </linearGradient>
        <radialGradient id="coreGlow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="rgba(137, 255, 189, 0.9)" />
          <stop offset="100%" stopColor="rgba(98, 255, 142, 0)" />
        </radialGradient>
      </defs>
      <rect
        x="8"
        y="8"
        width="112"
        height="112"
        rx="28"
        fill="rgba(11, 47, 36, 0.72)"
        stroke="rgba(137, 255, 189, 0.35)"
        strokeWidth="2"
      />
      <circle cx="64" cy="54" r="34" fill="url(#coreGlow)" />
      <path
        d="M64 24c18 5 32 22 32 42 0 20-14 34-32 38-18-4-32-18-32-38 0-20 14-37 32-42z"
        fill="url(#leafGradient)"
      />
      <path
        d="M64 38c-10 10-16 21-16 33 4-6 10-11 18-14 8-3 15-3 22 0-4-10-12-16-24-19z"
        fill="rgba(4, 21, 16, 0.45)"
      />
      <path
        d="M78 58c-12 6-22 16-26 30 8-8 16-12 26-13 10-1 18 1 26 6-8-10-16-18-26-23z"
        fill="rgba(4, 21, 16, 0.6)"
      />
      <path
        d="M50 48c6 6 10 14 10 24-8-6-14-12-18-20-4-8-5-16-4-24 4 6 8 12 12 20z"
        fill="rgba(193, 255, 217, 0.22)"
      />
    </svg>
  );
}
