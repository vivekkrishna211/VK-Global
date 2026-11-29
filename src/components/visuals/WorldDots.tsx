/**
 * Dotted/pixelated world map SVG graphic in muted steel-blue (#4A6583)
 * with highlighted glowing data nodes across Europe, Asia, Americas,
 * and Australia + subtle curved connection arcs.
 */

// Discrete world map dot clusters representing the continents
const WORLD_CONTINENT_DOTS: Array<[number, number]> = [
  // North America
  [85, 75], [105, 70], [125, 68], [145, 65], [165, 72], [185, 80],
  [75, 95], [95, 90], [115, 88], [135, 85], [155, 90], [175, 95], [195, 105],
  [85, 115], [105, 110], [125, 108], [145, 110], [165, 115], [180, 125],
  [110, 130], [130, 130], [145, 135], [160, 145], [140, 155], [150, 170],

  // South America
  [165, 195], [180, 190], [195, 195], [210, 205],
  [170, 215], [185, 210], [200, 220], [215, 230],
  [175, 235], [190, 235], [205, 245],
  [180, 255], [195, 260],
  [185, 275], [190, 290],

  // Europe
  [315, 75], [330, 70], [345, 68], [360, 70], [375, 75], [390, 70],
  [310, 95], [325, 90], [340, 85], [355, 88], [370, 92], [385, 90], [400, 95],
  [320, 115], [335, 110], [350, 112], [365, 115], [380, 118], [395, 120],

  // Africa
  [325, 140], [340, 135], [360, 135], [380, 140], [400, 145],
  [330, 160], [345, 160], [365, 165], [385, 168], [405, 170],
  [340, 185], [355, 185], [370, 190], [385, 195],
  [345, 210], [360, 215], [375, 220],
  [350, 235], [365, 240],
  [355, 260],

  // Asia
  [420, 75], [440, 72], [460, 70], [480, 75], [500, 70], [520, 75], [540, 80], [560, 85], [580, 90],
  [415, 95], [435, 92], [455, 90], [475, 92], [495, 95], [515, 98], [535, 100], [555, 105], [575, 110], [595, 115],
  [430, 115], [450, 112], [470, 115], [490, 120], [510, 125], [530, 128], [550, 130], [570, 135],
  [445, 135], [465, 138], [485, 142], [505, 145], [525, 150], [545, 155],
  [470, 160], [490, 165], [510, 170], [530, 175], [545, 180],
  [480, 185], [500, 190], [520, 195],

  // Australia & Oceania
  [560, 230], [580, 225], [600, 230],
  [550, 250], [570, 248], [590, 252], [610, 255],
  [560, 270], [580, 272], [600, 270],
];

// Highlighted global data hubs with coordinates
const GLOWING_NODES = [
  { label: "New York", cx: 165, cy: 90, color: "#C8B296" },
  { label: "London", cx: 340, cy: 85, color: "#C8B296" },
  { label: "Frankfurt", cx: 370, cy: 92, color: "#647A91" },
  { label: "Mumbai", cx: 470, cy: 160, color: "#C8B296" },
  { label: "Singapore", cx: 520, cy: 195, color: "#647A91" },
  { label: "Tokyo", cx: 575, cy: 110, color: "#C8B296" },
  { label: "Sydney", cx: 590, cy: 252, color: "#647A91" },
  { label: "São Paulo", cx: 200, cy: 220, color: "#647A91" },
];

// Inter-continental flight / data sync arcs
const CONNECTION_ARCS = [
  "M165 90 C 220 40, 280 40, 340 85",     // NY -> London
  "M340 85 C 380 50, 430 70, 470 160",    // London -> Mumbai
  "M470 160 C 490 170, 505 180, 520 195",  // Mumbai -> Singapore
  "M520 195 C 550 160, 565 130, 575 110",  // Singapore -> Tokyo
  "M520 195 C 550 220, 570 235, 590 252",  // Singapore -> Sydney
  "M165 90 C 180 140, 190 180, 200 220",   // NY -> Sao Paulo
];

export function WorldDots({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 660 320"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id="world-node-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background continent dots in muted steel-blue #4A6583 */}
      {WORLD_CONTINENT_DOTS.map(([x, y], idx) => (
        <circle
          key={idx}
          cx={x}
          cy={y}
          r={1.8}
          fill="#4A6583"
          opacity={0.65}
        />
      ))}

      {/* Curved data connection arcs */}
      {CONNECTION_ARCS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="rgba(200, 178, 150, 0.45)"
          strokeWidth="1.2"
          strokeDasharray={i % 2 === 0 ? "none" : "3,3"}
        />
      ))}

      {/* Glowing data nodes with halos */}
      {GLOWING_NODES.map((node) => (
        <g key={node.label}>
          {/* Outer soft aura */}
          <circle
            cx={node.cx}
            cy={node.cy}
            r={5.5}
            fill={node.color}
            opacity={0.25}
          />
          {/* Main glowing pin */}
          <circle
            cx={node.cx}
            cy={node.cy}
            r={2.8}
            fill={node.color}
            filter="url(#world-node-glow)"
          />
          {/* Core bright center */}
          <circle
            cx={node.cx}
            cy={node.cy}
            r={1.2}
            fill="#FFFFFF"
          />
        </g>
      ))}
    </svg>
  );
}
