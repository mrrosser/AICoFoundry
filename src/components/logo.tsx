import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <filter id="brush-stroke">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.1"
            numOctaves="1"
            result="warp"
          />
          <feDisplacementMap
            xChannelSelector="R"
            yChannelSelector="G"
            scale="2"
            in="SourceGraphic"
            in2="warp"
          />
        </filter>
        <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#F0E68C" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="url(#gold-gradient)"
        strokeWidth="6"
        fill="none"
        filter="url(#brush-stroke)"
      />
      <text
        x="25"
        y="40"
        fontFamily="serif"
        fontSize="20"
        fill="#D4AF37"
        textAnchor="middle"
      >
        A
      </text>
      <text
        x="75"
        y="40"
        fontFamily="serif"
        fontSize="20"
        fill="#D4AF37"
        textAnchor="middle"
      >
        I
      </text>
      <text
        x="25"
        y="75"
        fontFamily="serif"
        fontSize="20"
        fill="#D4AF37"
        textAnchor="middle"
      >
        C
      </text>
      <text
        x="75"
        y="75"
        fontFamily="serif"
        fontSize="20"
        fill="#D4AF37"
        textAnchor="middle"
      >
        F
      </text>
    </svg>
  );
}
