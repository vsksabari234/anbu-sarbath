interface LimeSliceProps {
  className?: string;
  variant?: 'outline' | 'filled';
}

export function LimeSlice({ className = '', variant = 'outline' }: LimeSliceProps) {
  const isFilled = variant === 'filled';
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        fill={isFilled ? 'rgba(126, 232, 106, 0.08)' : 'none'}
        stroke="#7EE86A"
        strokeWidth={isFilled ? '2.5' : '1.5'}
        strokeOpacity={isFilled ? '0.62' : '0.45'}
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="#F5C71A"
        strokeWidth="1"
        strokeOpacity="0.42"
      />
      {[0, 45, 90, 135].map((angle) => (
        <line
          key={angle}
          x1="60"
          y1="16"
          x2="60"
          y2="104"
          stroke="#7EE86A"
          strokeWidth="1.2"
          strokeOpacity="0.38"
          transform={`rotate(${angle} 60 60)`}
        />
      ))}
      <circle
        cx="60"
        cy="60"
        r="6"
        fill="#161D20"
        stroke="#F5C71A"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
    </svg>
  );
}
