interface DotStarMarkProps {
  className?: string;
  size?: number;
}

export function DotStarMark({ className, size = 24 }: DotStarMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 120"
      width={size}
      height={Math.round(size * 1.2)}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* 4-point asymmetrical star with elongated bottom spire */}
      <path d="M50 6 C53 31, 61 40, 86 44 C61 48, 53 58, 50 86 C47 58, 39 48, 14 44 C39 40, 47 31, 50 6 Z" />
      {/* Solid dot below the spire */}
      <circle cx="50" cy="103" r="10.5" />
    </svg>
  );
}
