/**
 * Intricate multi-strand flowing SVG wave mesh for the hero navy card:
 * 12-16 smooth cubic-bezier paths sweeping from bottom-left to top-right
 * in muted bronze (#A88C68) and steel blue (#647A91) with opacities from
 * 0.25 to 0.85 and glowing circular data nodes.
 */

interface WavePath {
  d: string;
  stroke: string;
  width: number;
  opacity: number;
}

const WAVES: WavePath[] = [
  // Base steel blue foundational streams
  { d: "M-60 620 C 140 560, 260 410, 520 280 S 760 120, 880 70", stroke: "#647A91", width: 1.5, opacity: 0.35 },
  { d: "M-50 580 C 160 520, 290 380, 540 250 S 780 90, 900 40", stroke: "#647A91", width: 1.2, opacity: 0.45 },
  { d: "M-40 660 C 170 590, 310 430, 570 290 S 800 130, 920 80", stroke: "#647A91", width: 1.0, opacity: 0.25 },
  { d: "M-30 540 C 180 470, 330 340, 580 220 S 810 80, 930 20", stroke: "#647A91", width: 1.6, opacity: 0.55 },

  // Muted bronze luminous strands
  { d: "M-50 510 C 190 450, 340 310, 600 190 S 820 60, 940 10", stroke: "#A88C68", width: 1.8, opacity: 0.75 },
  { d: "M-30 480 C 210 420, 360 280, 620 160 S 840 40, 950 -10", stroke: "#A88C68", width: 2.2, opacity: 0.85 },
  { d: "M-20 450 C 220 390, 370 260, 630 140 S 850 30, 960 -20", stroke: "#A88C68", width: 1.4, opacity: 0.65 },
  { d: "M-10 420 C 240 360, 390 230, 650 110 S 860 20, 970 -30", stroke: "#A88C68", width: 1.0, opacity: 0.45 },

  // Mid harmonic steel & bronze intertwining paths
  { d: "M-70 650 C 120 540, 280 430, 510 320 S 740 180, 870 120", stroke: "#647A91", width: 1.4, opacity: 0.40 },
  { d: "M-50 690 C 150 610, 320 470, 560 340 S 770 190, 890 140", stroke: "#A88C68", width: 1.3, opacity: 0.50 },
  { d: "M-80 570 C 130 490, 270 350, 530 230 S 760 80, 890 30", stroke: "#647A91", width: 1.7, opacity: 0.60 },
  { d: "M-60 530 C 150 440, 300 310, 570 190 S 790 50, 910 0", stroke: "#A88C68", width: 1.5, opacity: 0.70 },

  // Fine detail harmonic threads
  { d: "M-40 600 C 170 510, 330 370, 590 240 S 820 90, 930 45", stroke: "#647A91", width: 0.8, opacity: 0.30 },
  { d: "M-20 560 C 190 470, 350 330, 610 200 S 830 70, 940 25", stroke: "#A88C68", width: 0.9, opacity: 0.35 },
  { d: "M-90 640 C 110 530, 250 390, 500 270 S 730 130, 860 80", stroke: "#647A91", width: 1.1, opacity: 0.35 },
];

const DATA_NODES = [
  { cx: 180, cy: 470, r: 3.5, fill: "#A88C68", pulse: true },
  { cx: 330, cy: 340, r: 4.0, fill: "#A88C68", pulse: true },
  { cx: 580, cy: 220, r: 4.5, fill: "#A88C68", pulse: true },
  { cx: 810, cy: 80,  r: 3.5, fill: "#A88C68", pulse: true },
  { cx: 210, cy: 420, r: 3.0, fill: "#647A91", pulse: false },
  { cx: 360, cy: 280, r: 3.5, fill: "#647A91", pulse: false },
  { cx: 620, cy: 160, r: 3.5, fill: "#647A91", pulse: true },
  { cx: 770, cy: 190, r: 2.8, fill: "#647A91", pulse: false },
  { cx: 510, cy: 320, r: 3.2, fill: "#A88C68", pulse: false },
  { cx: 280, cy: 430, r: 2.5, fill: "#647A91", pulse: false },
  { cx: 540, cy: 250, r: 3.0, fill: "#647A91", pulse: false },
];

export function DataFlowVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Precision architectural dot grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient gradient glows */}
      <div className="absolute -bottom-16 -left-16 size-80 rounded-full bg-bronze/15 blur-3xl" />
      <div className="absolute -right-20 -top-20 size-80 rounded-full bg-steel/20 blur-3xl" />

      {/* Multi-strand flowing wave mesh */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 900 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="node-glow-bronze" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="node-glow-steel" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 15 flowing cubic bezier strands */}
        {WAVES.map((wave, i) => (
          <path
            key={i}
            d={wave.d}
            stroke={wave.stroke}
            strokeWidth={wave.width}
            strokeOpacity={wave.opacity}
            strokeLinecap="round"
          />
        ))}

        {/* Luminous circular data nodes positioned along the trajectory */}
        {DATA_NODES.map((node, i) => (
          <g key={i}>
            {/* Soft halo */}
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 2.2}
              fill={node.fill}
              opacity={0.2}
            />
            {/* Core glowing dot */}
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.fill}
              filter={node.fill === "#A88C68" ? "url(#node-glow-bronze)" : "url(#node-glow-steel)"}
            />
            {/* Inner white highlight */}
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 0.45}
              fill="#FFFFFF"
              opacity={0.85}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
