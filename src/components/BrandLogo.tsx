interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vm-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="vm-accent" x1="12" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Base arredondada */}
      <rect width="64" height="64" rx="16" fill="url(#vm-bg)" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="url(#vm-accent)"
        strokeOpacity="0.55"
        strokeWidth="2.5"
      />

      {/* Escudo clínico sutil (experiência / confiança) */}
      <path
        d="M32 10L49 16.5V31.5C49 42.5 41.8 50.8 32 54.5C22.2 50.8 15 42.5 15 31.5V16.5L32 10Z"
        fill="url(#vm-accent)"
        fillOpacity="0.14"
        stroke="url(#vm-accent)"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Cruz médica discreta no topo do escudo */}
      <rect x="30.2" y="15.5" width="3.6" height="9" rx="1.4" fill="#34d399" />
      <rect x="27.5" y="18.2" width="9" height="3.6" rx="1.4" fill="#34d399" />

      {/* "V" de Veterano que se transforma em Check de decisão (✓) */}
      <path
        d="M21.5 29.5L30.5 43L45 23.5"
        stroke="#ffffff"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 43L45 23.5"
        stroke="url(#vm-accent)"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
