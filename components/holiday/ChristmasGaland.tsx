"use client";

interface BulbSpec {
  x: number;
  y: number;
  core: string;
  glow: string;
  duration: number;
  delay: number;
}

/**
 * Exact points along wire M0,3 Q120,16 240,3:
 * y(t) = 3 + 26 * t * (1 - t), x(t) = 240 * t
 */
const BULBS: BulbSpec[] = [
  {
    x: 30,
    y: 5.84,
    core: "#f0d98c",
    glow: "#c9a84c",
    duration: 3.1,
    delay: 0.0,
  },
  {
    x: 72,
    y: 8.46,
    core: "#d1495b",
    glow: "#a31d28",
    duration: 3.8,
    delay: -1.1,
  },
  {
    x: 120,
    y: 9.5,
    core: "#fff6e0",
    glow: "#f0d98c",
    duration: 2.7,
    delay: -0.5,
  },
  {
    x: 168,
    y: 8.46,
    core: "#40a878",
    glow: "#1f6f4d",
    duration: 4.1,
    delay: -2.0,
  },
  {
    x: 210,
    y: 5.84,
    core: "#e8a848",
    glow: "#c97e21",
    duration: 3.4,
    delay: -1.4,
  },
];

const TILE_COUNT = 14; // Covers up to 3360px ultrawide screens cleanly

export function ChristmasGarland() {
  return (
    <div
      aria-hidden="true"
      className="fade-in pointer-events-none absolute left-0 right-0 top-full overflow-hidden flex justify-center"
    >
      {Array.from({ length: TILE_COUNT }, (_, tileIdx) => (
        <svg
          key={tileIdx}
          viewBox="0 0 240 38"
          width={240}
          height={38}
          className="shrink-0 w-[240px] h-[38px]"
          fill="none"
        >
          {/* Delicate pine sprigs at swag junctions */}
          <g strokeLinecap="round" strokeWidth="1.5">
            <path d="M0 2L10 9M0 2L5 12M0 3L15 6" stroke="#1e4d3a" />
            <path d="M0 2L8 6.5M0 3L3 9.5" stroke="#2f6f54" />
            <path d="M240 2L230 9M240 2L235 12M240 3L225 6" stroke="#1e4d3a" />
            <path d="M240 2L232 6.5M240 3L237 9.5" stroke="#2f6f54" />
          </g>

          {/* Draped dark-gold cord */}
          <path d="M0 3Q120 16 240 3" stroke="#5a4923" strokeWidth="1.25" />

          {/* Tiny crimson berry pair at center join */}
          <circle cx="2" cy="4.5" r="1.6" fill="#9e202b" />
          <circle cx="238" cy="4.5" r="1.6" fill="#9e202b" />

          {/* Hanging incandescent bulbs with concentric halos */}
          {BULBS.map((b, i) => {
            const delay = b.delay - ((tileIdx * 0.7) % 2.4);
            return (
              <g key={i}>
                {/* Brass socket */}
                <rect
                  x={b.x - 1.8}
                  y={b.y - 0.3}
                  width={3.6}
                  height={4.2}
                  rx={0.8}
                  fill="#7a6128"
                />
                {/* Twinkling bulb + glow */}
                <g
                  className="nw-twinkle"
                  style={{
                    transformOrigin: `${b.x}px ${b.y + 7}px`,
                    animationDuration: `${b.duration}s`,
                    animationDelay: `${delay.toFixed(2)}s`,
                  }}
                >
                  <circle
                    cx={b.x}
                    cy={b.y + 7.5}
                    r={11}
                    fill={b.glow}
                    fillOpacity={0.12}
                  />
                  <circle
                    cx={b.x}
                    cy={b.y + 7.5}
                    r={6.5}
                    fill={b.glow}
                    fillOpacity={0.24}
                  />
                  <ellipse
                    cx={b.x}
                    cy={b.y + 7.2}
                    rx={2.8}
                    ry={3.8}
                    fill={b.core}
                  />
                  <circle
                    cx={b.x - 0.9}
                    cy={b.y + 5.9}
                    r={0.9}
                    fill="#ffffff"
                    fillOpacity={0.85}
                  />
                </g>
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}
