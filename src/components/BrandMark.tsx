interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-7 h-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left architectural tower rising behind roof */}
      <path
        d="M11 22V8.5L18.5 3.5V16.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M14.5 19V7" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18.5 3.5L24.5 6.5V17.5" stroke="currentColor" strokeWidth="2" />
      {/* Twin architectural pitched roofs */}
      <path
        d="M4 31L19.5 15.5L34.5 31"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M25.5 22.5L32.5 15.5L44 31"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* 4-pane architectural gable window */}
      <rect x="16.5" y="23.5" width="2.4" height="2.4" fill="currentColor" />
      <rect x="20.1" y="23.5" width="2.4" height="2.4" fill="currentColor" />
      <rect x="16.5" y="27.1" width="2.4" height="2.4" fill="currentColor" />
      <rect x="20.1" y="27.1" width="2.4" height="2.4" fill="currentColor" />
    </svg>
  );
}
