import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface SpectrumLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

const UPPER_ARC_PATH =
  "M224,24 L267,26 L313,39 L346,57 L347,60 L355,64 L359,70 L361,69 L363,73 L367,74 L372,84 L378,88 L381,93 L384,93 L384,96 L387,97 L396,116 L400,119 L400,122 L404,124 L404,130 L408,139 L411,140 L413,149 L416,152 L417,165 L420,167 L422,176 L422,187 L425,197 L423,215 L424,231 L418,254 L411,267 L406,266 L412,224 L409,191 L399,160 L386,135 L385,135 L384,135 L384,139 L387,145 L390,162 L391,189 L387,212 L385,215 L382,215 L375,172 L365,144 L363,143 L363,147 L368,179 L366,182 L363,182 L347,143 L347,137 L344,132 L341,132 L340,128 L333,120 L333,115 L326,112 L317,102 L309,96 L306,96 L303,91 L297,88 L282,83 L257,80 L226,82 L229,84 L221,84 L222,82 L205,84 L192,87 L176,95 L163,97 L164,100 L159,102 L156,101 L158,103 L155,105 L131,109 L128,111 L129,114 L127,116 L117,117 L108,122 L104,120 L96,124 L96,123 L96,122 L93,122 L93,119 L85,118 L75,125 L69,124 L70,107 L76,93 L96,71 L108,62 L144,43 L172,33 L202,26 L224,25 Z";

const LOWER_ARC_PATH =
  "M103,202 L104,204 L106,202 L102,219 L102,229 L106,235 L105,251 L108,292 L109,279 L112,279 L117,289 L125,324 L131,341 L136,350 L146,361 L155,366 L182,373 L213,374 L230,368 L240,360 L254,357 L258,352 L264,349 L272,348 L279,339 L285,336 L296,334 L298,336 L307,337 L309,334 L313,333 L315,335 L315,348 L307,365 L299,373 L295,373 L291,380 L288,379 L288,382 L280,387 L274,387 L244,400 L222,402 L209,406 L191,405 L177,401 L159,399 L140,389 L137,390 L126,383 L113,370 L101,351 L99,342 L98,342 L97,342 L92,330 L88,313 L88,297 L86,295 L87,261 L96,218 L103,203 Z M97,305 L96,305 L95,305 L96,310 L97,306 Z M98,312 L97,318 L103,334 L98,313 Z M105,337 L104,341 L108,346 L105,338 Z";

export function SpectrumLogo({ variant = "dark", className }: SpectrumLogoProps) {
  const uid = useId().replace(/:/g, "");
  const yellowGradId = `specYellow-${uid}`;
  const violetGradId = `specViolet-${uid}`;
  const isLight = variant === "light";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="20 16 940 398"
      fill="none"
      role="img"
      aria-label="Spectrum Imaging — The Digital Pre-Press House"
      className={cn("h-auto w-auto select-none", className)}
    >
      <defs>
        <linearGradient id={yellowGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE01B" />
          <stop offset="100%" stopColor="#FFB800" />
        </linearGradient>
        <linearGradient id={violetGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          {isLight ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#DF9CF2" />
              <stop offset="100%" stopColor="#C064DF" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#DF9CF2" />
              <stop offset="45%" stopColor="#BA54D6" />
              <stop offset="100%" stopColor="#8A24A8" />
            </>
          )}
        </linearGradient>
      </defs>

      <path
        fill={`url(#${yellowGradId})`}
        stroke="#E59E00"
        strokeWidth="2"
        strokeLinejoin="round"
        d={UPPER_ARC_PATH}
      />
      <path
        fill={`url(#${yellowGradId})`}
        fillRule="evenodd"
        stroke="#E59E00"
        strokeWidth="2"
        strokeLinejoin="round"
        d={LOWER_ARC_PATH}
      />

      {/* Use native webfont kerning without lengthAdjust stretching */}
      <text
        x="48"
        y="236"
        fill={`url(#${violetGradId})`}
        stroke={isLight ? "#5A1372" : "#6E1B88"}
        strokeWidth={isLight ? "2.5" : "3"}
        paintOrder="stroke fill"
        letterSpacing="-1.5"
        style={{ fontFamily: "var(--font-display), system-ui, sans-serif" }}
        fontSize="94"
        fontWeight="800"
      >
        Spectrum Imaging
      </text>

      <text
        x="176"
        y="305"
        fill={isLight ? "#F4F2ED" : "#171717"}
        letterSpacing="1.8"
        style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
        fontSize="30"
        fontWeight="700"
      >
        THE DIGITAL PRE-PRESS HOUSE
      </text>

      <g transform="translate(768, 278)">
        <rect
          x="0"
          y="0"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 13 13)"
          fill={isLight ? "#67E8F9" : "#38BDF8"}
        />
        <rect
          x="43"
          y="0"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 56 13)"
          fill={isLight ? "#F472D0" : "#EC5AC4"}
        />
        <rect
          x="86"
          y="0"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 99 13)"
          fill="#FFC800"
        />
        <rect
          x="129"
          y="0"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 142 13)"
          fill={isLight ? "#2E2E2E" : "#171717"}
          stroke={isLight ? "#F4F2ED" : "none"}
          strokeWidth={isLight ? "1.5" : "0"}
        />
      </g>
    </svg>
  );
}
