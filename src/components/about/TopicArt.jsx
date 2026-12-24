/* The graphics of the topics being explored. Each cycle ends exactly as it began, so none of them ever jumps. */

function Frontend() {
  return (
    <>
      <rect className="gl" x="20" y="20" width="320" height="220" rx="16" />
      <path d="M20 50h320" />
      <path className="fn dot" d="M38 35h.01M50 35h.01M62 35h.01" />
      <rect className="fn pill" x="120" y="28" width="120" height="14" rx="7" />
      <rect className="fe a" rx="9" />
      <rect className="fe b" rx="9" />
      <rect className="fe c" rx="9" />
      <rect className="fe d" rx="9" />
      <rect className="fe e" rx="9" />
      <path className="fn hi" d="M50 84h46M50 98h30" />
      <rect className="fn tag" x="50" y="112" width="34" height="13" rx="6.5" />
    </>
  );
}

function Mobile() {
  return (
    <>
      <g className="ph1">
        <rect className="gl" x="56" y="62" width="84" height="164" rx="17" />
        <path className="fn" d="M70 88h30M70 102h48M70 150h56M70 164h38" />
      </g>
      <g className="ph2">
        <rect className="gl" x="220" y="62" width="84" height="164" rx="17" />
        <path className="fn" d="M250 88h40M242 102h48M242 150h48M256 164h34" />
      </g>
      <rect className="gl solid" x="126" y="20" width="108" height="220" rx="23" />
      <clipPath id="screen">
        <rect x="132" y="42" width="96" height="164" />
      </clipPath>
      <g clipPath="url(#screen)">
        <g className="feed">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0 ${i * 58})`}>
              <rect className={i === 2 ? "lit" : "gl"} x="138" y="50" width="84" height="48" rx="9" />
              <path className="fn" d="M148 66h32M148 80h52" />
            </g>
          ))}
        </g>
      </g>
      <path d="M168 31h24" className="hi" />
      <path className="dot" d="M154 222h.01M180 222h.01M206 222h.01" />
      <circle className="tap" cx="180" cy="142" r="15" />
    </>
  );
}

function Journey() {
  const route = "M66 185C66 112 112 79 180 79S294 108 294 171";
  return (
    <>
      <path className="dash" d={route} />
      <path className="route" pathLength="100" d={route} />
      {[
        [20, 150],
        [134, 44],
        [248, 136],
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect className="gl solid" width="92" height="70" rx="11" />
          <rect className={`stop s${i + 1}`} width="92" height="70" rx="11" />
          <path className="fn" d={["M14 18h30M14 31h64M14 44h48", "M14 16h64v24H14zM14 53h38", "M14 18h38M14 31h64M14 52h24M58 52h20"][i]} />
        </g>
      ))}
      <path className="cursor" d="M0 0l17 7-7.4 2.6L7 17z" />
    </>
  );
}

function Japanese() {
  return (
    <>
      <rect className="gl" x="76" y="26" width="208" height="208" rx="16" />
      <path className="dash fn" d="M180 26v208M76 130h208" />
      <g className="brush">
        <path pathLength="100" d="M108 98Q180 91 252 92" />
        <path pathLength="100" d="M180 52V210" />
        <path pathLength="100" d="M178 96Q156 150 100 182" />
        <path pathLength="100" d="M183 96Q206 150 262 179" />
        <path pathLength="100" d="M149 171H211" />
      </g>
    </>
  );
}

const LOOPS =
  "M112.0 176.0L113.0 169.1L113.2 162.4L112.6 155.9L111.4 149.7L109.5 143.9L107.0 138.6L103.9 133.9L100.4 129.8L96.5 126.4L92.4 123.7L88.0 121.7L83.6 120.5L79.1 120.0L74.7 120.3L70.6 121.3L66.6 123.0L63.1 125.4L60.0 128.4L57.3 131.9L55.3 135.8L53.9 140.2L53.1 144.9L53.0 149.8L53.6 154.9L55.0 160.0L57.1 165.1L59.9 170.0L63.3 174.7L67.4 179.1L72.2 183.1L77.4 186.7L83.2 189.8L89.3 192.3L95.8 194.1L102.6 195.4L109.5 195.9L116.5 195.8L123.5 195.0L130.4 193.5L137.2 191.4L143.7 188.6L149.9 185.2L155.6 181.3L160.9 176.8L165.7 172.0L170.0 166.8L173.6 161.3L176.6 155.6L179.0 149.8L180.7 144.0L181.7 138.2L182.1 132.5L181.9 127.1L181.1 121.9L179.8 117.0L178.0 112.6L175.7 108.6L173.1 105.2L170.2 102.3L167.0 99.9L163.7 98.2L160.4 97.1L157.0 96.7L153.7 96.8L150.6 97.6L147.7 98.9L145.1 100.7L142.8 103.0L141.0 105.8L139.6 108.9L138.8 112.4L138.5 116.1L138.7 120.0L139.6 124.0L141.0 128.0L143.0 132.0L145.6 135.8L148.7 139.5L152.4 142.9L156.5 146.0L161.1 148.8L166.0 151.1L171.3 152.9L176.8 154.3L182.6 155.1L188.4 155.4L194.4 155.2L200.3 154.4L206.1 153.0L211.8 151.1L217.3 148.7L222.5 145.9L227.4 142.6L232.0 138.9L236.1 134.9L239.7 130.6L242.9 126.1L245.5 121.5L247.7 116.8L249.3 112.0L250.5 107.3L251.1 102.7L251.2 98.2L250.9 94.0L250.1 90.1L249.0 86.5L247.5 83.3L245.8 80.5L243.8 78.1L241.7 76.2L239.4 74.7L237.1 73.8L234.9 73.3L232.7 73.3L230.6 73.8L228.7 74.7L227.0 76.0L225.7 77.7L224.6 79.7L224.0 82.0L223.7 84.6L223.9 87.3L224.5 90.1L225.5 93.1L227.0 96.0L228.9 98.9L231.3 101.7L234.1 104.3L237.3 106.8L240.8 108.9L244.7 110.8L248.9 112.4L253.3 113.6L257.9 114.5L262.6 114.9L267.4 114.9L272.2 114.5L277.1 113.7L281.8 112.5L286.5 110.9L291.0 108.9L295.2 106.6L299.2 103.9L303.0 101.0L306.4 97.8L309.5 94.5L312.2 90.9L314.5 87.3L316.4 83.7L318.0 80.0";

function Process() {
  return (
    <>
      <path className="fn dash" d="M30 226h300M30 176L330 52" />
      <path className="soft" d={LOOPS} />
      <path className="run halo" pathLength="100" d={LOOPS} />
      <path className="run" pathLength="100" d={LOOPS} />
      <circle className="hub" cx="318.0" cy="80.0" r="5" />
    </>
  );
}

function Quality() {
  return (
    <>
      {Array.from({ length: 15 }, (_, i) => {
        const [column, row] = [i % 5, Math.floor(i / 5)];
        const faulty = i === 8;
        return (
          <g key={i} transform={`translate(${36 + column * 60} ${46 + row * 60})`} className={`cell c${column}`}>
            <rect className="gl" width="48" height="48" rx="12" />
            <path className={faulty ? "ok late" : "ok"} pathLength="100" d="M15 25l6.5 6.5L34 18" />
            {faulty && <path className="bad" d="M17 17l14 14M31 17L17 31" />}
          </g>
        );
      })}
      <g className="scan">
        <path className="halo" d="M30 30v200" />
        <path d="M30 30v200" />
      </g>
    </>
  );
}

const graphics = {
  "Modern frontend": Frontend,
  "Mobile App Development": Mobile,
  "UX & User Oriented Development": Journey,
  "Japanese [N3]": Japanese,
  "Software Process Improvement": Process,
  "Quality Assurance": Quality,
};

export default function TopicArt({ topic }) {
  const Graphic = graphics[topic];
  if (!Graphic) return null;
  return (
    <svg className="art" viewBox="0 0 360 260" aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#a9d3fa" stopOpacity=".26" />
          <stop offset="1" stopColor="#a9d3fa" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="glass-lit" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#d6ebff" />
          <stop offset="1" stopColor="#6fa9de" />
        </linearGradient>
      </defs>
      <Graphic />
    </svg>
  );
}
