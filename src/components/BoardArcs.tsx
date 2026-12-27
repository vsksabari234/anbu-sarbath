interface BoardArcsProps {
  side: 'left' | 'right';
  className?: string;
}

/**
 * Custom curved arcs directly inspired by the real Anbu Sarbath signboard
 * ("அன்பு சர்பத் — A sip of love") in Kallakurichi.
 */
export function BoardArcs({ side, className = 'w-8 h-10' }: BoardArcsProps) {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      aria-hidden="true"
      className={`${className} ${isRight ? 'scale-x-[-1]' : ''} animate-arc-in`}
    >
      <path
        d="M16 4C6 12 6 36 16 44"
        stroke="#E92B7F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M22 9C14 15 14 33 22 39"
        stroke="#1ECAD3"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M28 14C22 19 22 29 28 34"
        stroke="#F58B23"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M33 19C29 22 29 26 33 29"
        stroke="#F5C71A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal horizontal signboard spectrum accent line.
 */
export function SpectrumRule({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-[3px] w-full bg-board-spectrum rounded-full ${className}`}
    />
  );
}
