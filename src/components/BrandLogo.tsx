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
        <linearGradient id="hs-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="hs-accent" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Base do ícone */}
      <rect width="64" height="64" rx="16" fill="url(#hs-bg)" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="url(#hs-accent)"
        strokeOpacity="0.55"
        strokeWidth="2.5"
      />

      {/* Cruz médica ("Help") */}
      <rect x="26" y="13" width="12" height="38" rx="4" fill="url(#hs-accent)" fillOpacity="0.22" />
      <rect x="13" y="26" width="38" height="12" rx="4" fill="url(#hs-accent)" fillOpacity="0.22" />

      {/* Linha de incisão diagonal suave */}
      <path
        d="M21 43L43 21"
        stroke="#e2e8f0"
        strokeOpacity="0.55"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="2 4"
      />

      {/* 3 pontos cirúrgicos ("Sutura") */}
      <path
        d="M22 33L31 42"
        stroke="url(#hs-accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M27.5 27.5L36.5 36.5"
        stroke="#ffffff"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M33 22L42 31"
        stroke="url(#hs-accent)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Agulha cirúrgica curva (arco superior direito) */}
      <path
        d="M39 14.5C45.5 16 49.5 21 49.5 27.5"
        stroke="#34d399"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="38.5" cy="14.5" r="2.2" fill="#22d3ee" />
    </svg>
  );
}
