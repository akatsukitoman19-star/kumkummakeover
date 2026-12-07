interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="kmGold" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D18A" />
            <stop offset="50%" stopColor="#D6B45C" />
            <stop offset="100%" stopColor="#B88A32" />
          </linearGradient>
        </defs>
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="2"
          fill="#080808"
          stroke="url(#kmGold)"
          strokeWidth="1.25"
        />
        <rect
          x="5"
          y="5"
          width="34"
          height="34"
          rx="1"
          stroke="#D6B45C"
          strokeOpacity="0.35"
          strokeWidth="0.75"
        />
        <path
          d="M14 14V30M14 22L22 14M17.5 18.5L22.5 30"
          stroke="url(#kmGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 30V14L27.5 22L32 14V30"
          stroke="url(#kmGold)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#F8F2E6] whitespace-nowrap shrink-0">
        Kumkum <span className="italic font-normal text-[#D6B45C]">Make Over</span>
      </span>
    </span>
  );
}
