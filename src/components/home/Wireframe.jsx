/* Sketch of the HomeHero landing page, drawn to match its screenshot exactly. `at` sets the drawing order. */
const boxes = [
  [949, 10, 87, 40, 8, 3],
  [1043, 10, 74, 40, 8, 4],
  [143, 126, 505, 396, 12, 2],
  [177, 147, 258, 31, 15, 5],
  [177, 374, 129, 40, 8, 10],
  [313, 374, 153, 40, 8, 10],
  [177, 428, 141, 33, 16, 11],
  [325, 428, 160, 33, 16, 11],
  [177, 469, 141, 33, 16, 12],
  [834, 190, 302, 166, 12, 6],
  [715, 334, 209, 125, 12, 7],
  [960, 336, 151, 99, 12, 8],
];
const textLines = [
  [163, 31, 98, 1],
  [506, 31, 37, 2],
  [564, 31, 56, 2],
  [641, 31, 45, 3],
  [707, 31, 66, 3],
  [177, 213, 394, 6],
  [177, 251, 358, 7],
  [177, 286, 410, 8],
  [177, 308, 415, 8],
  [177, 329, 417, 9],
  [177, 351, 82, 9],
];
const strokes = [
  ["M0 60H1280", 0],
  ["M834 190l302 166M1136 190L834 356", 9],
  ["M715 334l209 125M924 334L715 459", 10],
  ["M960 336l151 99M1111 336L960 435", 11],
];

export default function Wireframe() {
  return (
    <svg viewBox="0 0 1280 588">
      {Array.from({ length: 15 }, (_, i) => (
        <path key={`v${i}`} className="g" d={`M${(i + 1) * 80} 0V588`} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={`h${i}`} className="g" d={`M0 ${(i + 1) * 73.5}H1280`} />
      ))}
      {strokes.map(([d, at]) => (
        <path key={d} pathLength="1" d={d} style={{ "--i": at }} />
      ))}
      {textLines.map(([x, y, width, at]) => (
        <path
          key={`${x}-${y}`}
          className="s"
          pathLength="1"
          d={`M${x} ${y}h${width}`}
          style={{ "--i": at }}
        />
      ))}
      {boxes.map(([x, y, width, height, rx, at]) => (
        <rect
          key={`${x}-${y}`}
          pathLength="1"
          x={x}
          y={y}
          width={width}
          height={height}
          rx={rx}
          style={{ "--i": at }}
        />
      ))}
    </svg>
  );
}
