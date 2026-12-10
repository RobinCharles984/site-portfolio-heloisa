export function BackgroundRibbons() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="h-full w-full opacity-50"
        viewBox="0 0 1440 1800"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ribbonPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7C0A8" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#8C6A4F" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#5D4037" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="ribbonSecondary" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8D8C8" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#A68468" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3E2723" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <path
          d="M-120 220 C 260 60, 480 480, 920 290 C 1220 160, 1380 420, 1580 340"
          stroke="url(#ribbonPrimary)"
          strokeWidth="2.5"
        />
        <path
          d="M-100 250 C 300 90, 500 520, 940 325 C 1240 195, 1390 455, 1580 375"
          stroke="url(#ribbonSecondary)"
          strokeWidth="1.2"
        />

        <path
          d="M1560 760 C 1180 620, 960 1040, 520 860 C 240 745, 60 980, -140 900"
          stroke="url(#ribbonPrimary)"
          strokeWidth="2.5"
        />
        <path
          d="M1560 795 C 1160 655, 940 1075, 500 895 C 220 780, 40 1015, -140 935"
          stroke="url(#ribbonSecondary)"
          strokeWidth="1.2"
        />

        <path
          d="M-120 1440 C 280 1280, 620 1660, 1060 1430 C 1280 1315, 1420 1520, 1580 1460"
          stroke="url(#ribbonPrimary)"
          strokeWidth="2.2"
        />
      </svg>
    </div>
  );
}