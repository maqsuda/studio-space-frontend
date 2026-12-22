import { cn } from "cn";

export function StudioIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 340"
      role="img"
      aria-label="Illustration of an empty photo studio with softbox lights, a camera on a tripod and a 404 backdrop"
      className={cn("h-auto w-full", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="nf-bg"
          x1="0"
          y1="0"
          x2="520"
          y2="340"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F7F3FC" />
          <stop offset="1" stopColor="#EDE3F9" />
        </linearGradient>
        <linearGradient
          id="nf-backdrop"
          x1="130"
          y1="46"
          x2="390"
          y2="280"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E7D8F7" />
        </linearGradient>
        <linearGradient
          id="nf-beam-left"
          x1="106"
          y1="104"
          x2="250"
          y2="290"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A66BD2" stopOpacity="0.35" />
          <stop offset="1" stopColor="#A66BD2" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="nf-beam-right"
          x1="414"
          y1="104"
          x2="270"
          y2="290"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C7A4E8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#C7A4E8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="520" height="340" rx="28" fill="url(#nf-bg)" />

      {/* Floor shadow */}
      <ellipse cx="260" cy="298" rx="205" ry="24" fill="#A66BD2" opacity="0.13" />

      {/* Backdrop paper */}
      <rect
        x="130"
        y="46"
        width="260"
        height="238"
        rx="10"
        fill="url(#nf-backdrop)"
        stroke="#D9C2F0"
        strokeWidth="2"
      />
      <path
        d="M130 262c0-10 8-18 18-18h224c10 0 18 8 18 18v22H130v-22Z"
        fill="#DCC5F3"
        opacity="0.55"
      />

      {/* 404 on backdrop */}
      <text
        x="260"
        y="142"
        textAnchor="middle"
        fontSize="84"
        fontWeight="700"
        fill="#A66BD2"
        opacity="0.22"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        404
      </text>

      {/* Light beams */}
      <path d="M106 104 236 268H148L106 190V104Z" fill="url(#nf-beam-left)" />
      <path d="M414 104 284 268h88l42-78V104Z" fill="url(#nf-beam-right)" />

      {/* Left softbox */}
      <g>
        <path
          d="M66 272V128M66 272l-22 18M66 272l22 18M66 272v14"
          stroke="#714EAA"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect
          x="38"
          y="66"
          width="64"
          height="66"
          rx="12"
          fill="#FFFFFF"
          stroke="#A66BD2"
          strokeWidth="3"
        />
        <rect
          x="50"
          y="78"
          width="40"
          height="42"
          rx="8"
          fill="#F3E9FC"
          stroke="#D2B5F2"
          strokeWidth="2"
        />
      </g>

      {/* Right spotlight */}
      <g>
        <path
          d="M454 272V128M454 272l-22 18M454 272l22 18M454 272v14"
          stroke="#714EAA"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect
          x="418"
          y="66"
          width="64"
          height="66"
          rx="12"
          fill="#FFFFFF"
          stroke="#A66BD2"
          strokeWidth="3"
        />
        <circle cx="450" cy="99" r="20" fill="#F3E9FC" stroke="#D2B5F2" strokeWidth="2" />
        <circle cx="450" cy="99" r="9" fill="#D2B5F2" />
      </g>

      {/* Camera on tripod */}
      <g>
        <path
          d="M260 236v18M260 254l-30 42M260 254l30 42M260 254v42"
          stroke="#4B2E68"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="204" y="166" width="112" height="70" rx="14" fill="#2B1B3D" />
        <rect x="238" y="148" width="44" height="24" rx="7" fill="#3B2552" />
        <rect x="218" y="176" width="14" height="10" rx="3" fill="#A66BD2" />
        <circle cx="262" cy="201" r="27" fill="#714EAA" />
        <circle cx="262" cy="201" r="27" stroke="#D2B5F2" strokeWidth="5" />
        <circle cx="262" cy="201" r="14" fill="#1D1029" />
        <circle cx="255" cy="194" r="4" fill="#FFFFFF" opacity="0.75" />
        <circle cx="306" cy="176" r="4" fill="#F87171" />
      </g>

      {/* Sparkles */}
      <g fill="#A66BD2" opacity="0.8">
        <path d="M118 42c1.5 9 4.5 12 13.5 13.5-9 1.5-12 4.5-13.5 13.5-1.5-9-4.5-12-13.5-13.5 9-1.5 12-4.5 13.5-13.5Z" />
        <path d="M402 34c1.2 7 3.5 9.3 10.5 10.5-7 1.2-9.3 3.5-10.5 10.5-1.2-7-3.5-9.3-10.5-10.5 7-1.2 9.3-3.5 10.5-10.5Z" />
        <circle cx="88" cy="182" r="4" />
        <circle cx="438" cy="196" r="4" />
      </g>
    </svg>
  );
}

export default StudioIllustration;
