import React from "react";

/* ------------------------------------------------------------------
   Themed inline SVG illustrations for the 4 sales-automation tiles.
   Each illustration is stroke-only, lime accent, works over any
   dark or cream gradient background.
------------------------------------------------------------------ */

const stroke = "#c9f542";
const strokeSoft = "rgba(201,245,66,0.4)";
const dark = "#0e2a1e";

export const RadarIllustration = ({ className = "" }) => (
    <svg
        viewBox="0 0 400 300"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <g fill="none" stroke={strokeSoft} strokeWidth="1">
            <circle cx="200" cy="180" r="40" />
            <circle cx="200" cy="180" r="80" />
            <circle cx="200" cy="180" r="120" />
            <circle cx="200" cy="180" r="160" />
        </g>
        <line
            x1="200"
            y1="180"
            x2="340"
            y2="90"
            stroke={stroke}
            strokeWidth="1.5"
        />
        {/* dots */}
        {[
            [140, 100, 4],
            [280, 70, 5],
            [90, 200, 3],
            [320, 230, 4],
            [190, 60, 3],
            [130, 250, 3],
        ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={stroke} />
        ))}
        <circle cx="200" cy="180" r="6" fill={stroke} />
        <circle cx="200" cy="180" r="14" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
);

export const NurtureIllustration = ({ className = "" }) => (
    <svg
        viewBox="0 0 400 300"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* three stacked envelopes */}
        <g fill={dark} stroke={stroke} strokeWidth="1.5">
            <rect x="70" y="60" width="200" height="120" rx="6" opacity="0.35" />
            <rect x="100" y="90" width="200" height="120" rx="6" opacity="0.65" />
            <rect x="130" y="120" width="200" height="120" rx="6" />
        </g>
        <path
            d="M130 120 L230 195 L330 120"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
        />
        {/* chat bubble */}
        <g fill="none" stroke={stroke} strokeWidth="1.5">
            <rect x="50" y="200" width="90" height="50" rx="10" />
            <path d="M70 250 L60 265 L82 250" fill={stroke} stroke="none" />
            <line x1="65" y1="215" x2="120" y2="215" strokeWidth="1" />
            <line x1="65" y1="230" x2="105" y2="230" strokeWidth="1" />
        </g>
    </svg>
);

export const ScoringIllustration = ({ className = "" }) => (
    <svg
        viewBox="0 0 400 300"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* dashboard frame */}
        <rect
            x="60"
            y="50"
            width="280"
            height="200"
            rx="10"
            fill={dark}
            stroke={stroke}
            strokeWidth="1.5"
            opacity="0.9"
        />
        {/* bars */}
        {[
            [90, 200, 30, 40],
            [130, 180, 30, 60],
            [170, 140, 30, 100],
            [210, 110, 30, 130],
            [250, 90, 30, 150],
            [290, 130, 30, 110],
        ].map(([x, y, w, h], i) => (
            <rect
                key={i}
                x={x}
                y={y}
                width={w}
                height={h}
                rx="3"
                fill={i > 2 ? stroke : strokeSoft}
            />
        ))}
        {/* score label */}
        <g>
            <rect
                x="80"
                y="65"
                width="70"
                height="22"
                rx="11"
                fill={stroke}
            />
            <text
                x="115"
                y="80"
                fontSize="12"
                fontWeight="600"
                fill={dark}
                textAnchor="middle"
                fontFamily="Inter Tight, sans-serif"
            >
                Score 92
            </text>
        </g>
    </svg>
);

export const RetargetIllustration = ({ className = "" }) => (
    <svg
        viewBox="0 0 400 300"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        {/* big circular arrow */}
        <path
            d="M200 60 A100 100 0 1 1 100 160"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
        />
        <polygon
            points="90,150 100,160 90,175 82,163"
            fill={stroke}
        />
        {/* small nodes representing audiences */}
        <g fill={dark} stroke={stroke} strokeWidth="1.5">
            <circle cx="200" cy="60" r="16" />
            <circle cx="290" cy="120" r="12" />
            <circle cx="310" cy="200" r="14" />
            <circle cx="230" cy="250" r="12" />
            <circle cx="140" cy="240" r="10" />
        </g>
        <g fill={stroke}>
            <circle cx="200" cy="60" r="4" />
            <circle cx="290" cy="120" r="3" />
            <circle cx="310" cy="200" r="4" />
            <circle cx="230" cy="250" r="3" />
            <circle cx="140" cy="240" r="3" />
        </g>
        {/* connection lines */}
        <g stroke={strokeSoft} strokeWidth="1" strokeDasharray="3 4">
            <line x1="200" y1="60" x2="290" y2="120" />
            <line x1="290" y1="120" x2="310" y2="200" />
            <line x1="310" y1="200" x2="230" y2="250" />
            <line x1="230" y1="250" x2="140" y2="240" />
        </g>
    </svg>
);

export const ILLUSTRATIONS = {
    "Lead Generation": RadarIllustration,
    "Lead Nurturing": NurtureIllustration,
    "Lead Scoring": ScoringIllustration,
    "Retargeting Automation": RetargetIllustration,
};
