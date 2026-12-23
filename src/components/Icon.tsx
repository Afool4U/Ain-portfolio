const icons = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  upRight: "M5 19 19 5M6 5h13v13",
  back: "M19 12H5m6-6-6 6 6 6",
  down: "M12 3v17m-7-7 7 7 7-7",
  up: "M12 21V4m-7 7 7-7 7 7",
  moon: "M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z",
  sun: "M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M20 4l-1.6 1.6M5.6 18.4 4 20",
  globe:
    "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M3 12h18M12 2.5c-5.5 5-5.5 14 0 19 5.5-5 5.5-14 0-19Z",
  pause: "M9 6v12m6-12v12",
  play: "m8 6 9 6-9 6Z",
  menu: "M2 8h20M2 16h20",
  close: "m5 5 14 14M19 5 5 19",
};
export function Icon({
  name,
  size = 20,
}: {
  name: keyof typeof icons;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "pause" ? 2.8 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}
export function Spark() {
  return (
    <svg className="spark" viewBox="0 0 48 48" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30 + 12} 24 24)`}
          d="M24 0v48"
          stroke="currentColor"
          strokeWidth="5"
        />
      ))}
    </svg>
  );
}
