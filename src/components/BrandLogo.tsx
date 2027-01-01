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
        <linearGradient id="vm-pro-bg" x1="8" y1="4" x2="56" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#132238" />
          <stop offset="55%" stopColor="#09111f" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="vm-pro-glow" x1="12" y1="8" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id="vm-pro-v-left" x1="16" y1="18" x2="34" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="vm-pro-v-right" x1="30" y1="48" x2="49" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>

      {/* Base squircle premium */}
      <rect width="64" height="64" rx="16" fill="url(#vm-pro-bg)" />
      {/* Luz ambiente sutil no topo */}
      <ellipse cx="32" cy="8" rx="22" ry="10" fill="#22d3ee" fillOpacity="0.12" />
      {/* Borda refinada */}
      <rect
        x="1.25"
        y="1.25"
        width="61.5"
        height="61.5"
        rx="14.75"
        stroke="url(#vm-pro-glow)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Monograma "V" geométrico de precisão — haste esquerda (branco clínico) */}
      <path
        d="M17.5 20.5L29.6 45.2C30.4 46.8 32.7 46.8 33.5 45.2L35.4 41.3L24.7 19.8C24.2 18.8 23.2 18.2 22.1 18.2H19.4C17.9 18.2 16.9 19.3 17.5 20.5Z"
        fill="url(#vm-pro-v-left)"
      />

      {/* Monograma "V" — haste direita ascendente (ciano -> esmeralda) */}
      <path
        d="M31.6 46.4C32.7 46.4 33.7 45.8 34.2 44.8L46.5 20.5C47.1 19.3 46.1 18.2 44.6 18.2H41.8C40.7 18.2 39.7 18.8 39.2 19.8L29.3 39.8L31.6 46.4Z"
        fill="url(#vm-pro-v-right)"
      />

      {/* Cruz médica minimalista de precisão no centro superior */}
      <rect x="30.25" y="13.5" width="3.5" height="10" rx="1.4" fill="#34d399" />
      <rect x="27" y="16.75" width="10" height="3.5" rx="1.4" fill="#34d399" />
    </svg>
  );
}
