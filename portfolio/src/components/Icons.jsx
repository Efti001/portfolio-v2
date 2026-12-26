const base = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", "aria-hidden": true };

/* 8-bit Pixel-Art Brotherhood Crest */
export const PixelCrestIcon = (p) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    aria-hidden="true"
    {...p}
  >
    {/* Outer cyan hood / chevron */}
    <path
      d="M7 1h2v2H7zM6 3h4v2H6zM5 5h2v2H5zM9 5h2v2H9zM4 7h2v3H4zM10 7h2v3h-2zM3 10h2v4H3zM11 10h2v4h-2zM2 13h3v1H2zM11 13h3v1h-3z"
      fill="#00f5ff"
    />
    {/* Inner crimson blade / diamond */}
    <path d="M7 7h2v2H7zM6 9h4v2H6zM5 11h6v1H5z" fill="#ff2a5f" />
    {/* Gold coin pip at base */}
    <rect x="7" y="13" width="2" height="2" fill="#ffd000" />
  </svg>
);

/* Cute 24x24 Pixel-Art Chibi Assassin waving Hi! */
export const ChibiAssassinIcon = (p) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    shapeRendering="crispEdges"
    aria-hidden="true"
    {...p}
  >
    {/* Beaked white Assassin hood */}
    <path
      d="M10 1h2v1h-2zM9 2h4v1H9zM7 3h8v1H7zM6 4h10v2H6zM5 6h12v6H5z"
      fill="#f8fafc"
    />
    {/* Hood shading & beak overhang */}
    <path
      d="M6 5h2v1H6zM14 5h2v1h-2zM10 5h2v2h-2zM5 11h2v1H5zM15 11h2v1h-2z"
      fill="#cbd5e1"
    />
    {/* Hood interior shadow */}
    <rect x="7" y="6" width="8" height="2" fill="#1e293b" />
    {/* Chibi face */}
    <rect x="7" y="8" width="8" height="4" fill="#fde68a" />
    {/* Cute Animus cyan eyes */}
    <rect x="8" y="8" width="2" height="2" fill="#0f172a" />
    <rect x="12" y="8" width="2" height="2" fill="#0f172a" />
    <rect x="8" y="8" width="1" height="1" fill="#00f5ff" />
    <rect x="12" y="8" width="1" height="1" fill="#00f5ff" />
    {/* Rosy blush cheeks */}
    <rect x="7" y="10" width="1" height="1" fill="#fb7185" />
    <rect x="14" y="10" width="1" height="1" fill="#fb7185" />
    {/* Cute tiny smile */}
    <rect x="10" y="10" width="2" height="1" fill="#92400e" />

    {/* Crimson shoulder cape & collar */}
    <path d="M5 12h12v2H5zM4 13h2v4H4z" fill="#ff2a5f" />
    {/* White Assassin tunic */}
    <path d="M6 14h10v6H6z" fill="#f8fafc" />
    <path d="M10 14h2v6h-2z" fill="#e2e8f0" />
    {/* Crimson sash & gold buckle */}
    <rect x="6" y="16" width="10" height="2" fill="#ff2a5f" />
    <rect x="10" y="16" width="2" height="2" fill="#ffd000" />
    {/* Boots */}
    <rect x="7" y="20" width="3" height="2" fill="#1e293b" />
    <rect x="12" y="20" width="3" height="2" fill="#1e293b" />

    {/* Animated waving right arm */}
    <g className="chibi-wave">
      <rect x="16" y="12" width="2" height="2" fill="#f8fafc" />
      <rect x="17" y="10" width="2" height="2" fill="#ff2a5f" />
      <rect x="18" y="8" width="3" height="2" fill="#fde68a" />
      {/* Tiny sparkle next to waving hand */}
      <rect x="21" y="6" width="1" height="1" fill="#00f5ff" />
      <rect x="22" y="8" width="1" height="1" fill="#ffd000" />
    </g>
  </svg>
);

export const GitHubIcon = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.184 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.295 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.944.359.309.678.919.678 1.852 0 1.336-.012 2.417-.012 2.747 0 .267.18.577.688.48C19.138 20.203 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
  </svg>
);

export const LinkedInIcon = (p) => (
  <svg {...base} fill="currentColor" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export const MailIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const ArrowUpRightIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const BriefcaseIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="3" y="7" width="18" height="13" rx="1" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
  </svg>
);

export const CapIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </svg>
);

export const LockIcon = (p) => (
  <svg {...base} {...stroke} {...p}>
    <rect x="5" y="11" width="14" height="10" rx="1" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
