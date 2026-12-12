// Ilustrasi vektor robot ramah ber-headset biru + balon dialog + ikon centang hijau.
export default function RobotIllustration() {
  return (
    <svg
      viewBox="0 0 320 260"
      className="h-auto w-full max-w-sm select-none"
      role="img"
      aria-label="Ilustrasi robot ramah ber-headset biru dengan balon dialog dan ikon centang hijau"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="robotBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EEF2FF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="300" height="240" rx="28" fill="url(#robotBg)" />

      {/* Balon dialog */}
      <g transform="translate(168 46)">
        <rect x="0" y="0" width="118" height="66" rx="16" fill="#FFFFFF" stroke="#E2E8F0" />
        <path d="M22 66 L22 84 L44 66 Z" fill="#FFFFFF" stroke="#E2E8F0" />
        <rect x="16" y="18" width="86" height="7" rx="3.5" fill="#C7D2FE" />
        <rect x="16" y="32" width="66" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="16" y="46" width="50" height="7" rx="3.5" fill="#E2E8F0" />
      </g>

      {/* Robot */}
      <g transform="translate(96 78)">
        {/* antena */}
        <line x1="50" y1="0" x2="50" y2="14" stroke="#3B49DF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="0" r="6" fill="#6366F1" />

        {/* kepala */}
        <rect x="10" y="14" width="80" height="64" rx="18" fill="#3B49DF" />
        {/* wajah */}
        <rect x="22" y="30" width="56" height="34" rx="10" fill="#FFFFFF" />
        {/* mata */}
        <circle cx="38" cy="47" r="5" fill="#3B49DF" />
        <circle cx="62" cy="47" r="5" fill="#3B49DF" />
        {/* senyum */}
        <path d="M40 58 Q50 65 60 58" stroke="#3B49DF" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* headset */}
        <path d="M10 40 Q50 -6 90 40" stroke="#1E3A8A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="2" y="38" width="14" height="24" rx="6" fill="#1E3A8A" />
        <rect x="84" y="38" width="14" height="24" rx="6" fill="#1E3A8A" />

        {/* badan */}
        <rect x="26" y="86" width="48" height="44" rx="12" fill="#4F46E5" />
        <circle cx="50" cy="108" r="8" fill="#FFFFFF" />
        {/* lengan */}
        <rect x="8" y="92" width="14" height="30" rx="7" fill="#3B49DF" />
        <rect x="78" y="92" width="14" height="30" rx="7" fill="#3B49DF" />
      </g>

      {/* Ikon centang hijau */}
      <g transform="translate(196 178)">
        <circle cx="26" cy="26" r="26" fill="#DCFCE7" stroke="#22C55E" strokeWidth="3" />
        <path d="M15 26 L22 33 L38 18" stroke="#22C55E" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
