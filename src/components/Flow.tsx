// Two interleaved fans of curves. The low middle leaves the type undisturbed.
function fan(reverse: boolean) {
  return Array.from({ length: 58 }, (_, i) => {
    const k = i / 57;
    const d = reverse
      ? `M-20 ${560 + 250 * k} C260 ${980 - 550 * k} 500 ${500 + 410 * k} 855 ${700 - 58 * k} S 1240 ${90 + 545 * k} 1470 ${300 + 120 * k}`
      : `M-20 ${530 + 220 * k} C250 ${465 + 435 * k} 475 ${975 - 125 * k} 825 ${720 - 50 * k} S 1180 ${350 + 480 * k} 1470 ${400 - 210 * k}`;
    return (
      <path
        d={d}
        key={i}
        opacity={Math.round((0.15 + 0.85 * Math.sin(k * Math.PI)) * 100) / 100}
      />
    );
  });
}
export default function Flow() {
  return (
    <div className="flow" aria-hidden="true">
      <i />
      <i />
      <i />
      <svg viewBox="0 0 1440 850" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="strand">
            <stop stopColor="#23bacf" />
            <stop offset=".39" stopColor="#99e5fb" stopOpacity=".25" />
            <stop offset=".69" stopColor="#66c6fa" />
            <stop offset="1" stopColor="#03bcd9" />
          </linearGradient>
        </defs>
        <g stroke="url(#strand)" strokeWidth=".85">
          {fan(false)}
        </g>
        <g
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray=".2 5"
          strokeLinecap="round"
        >
          {fan(true)}
        </g>
      </svg>
    </div>
  );
}
