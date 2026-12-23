"use client";

import { useState } from "react";
import { copy, tools, type Locale } from "@/content/portfolio";
import { Icon } from "./Icon";

const marks = {
  Figma: (
    <g fill="currentColor">
      <path d="M24 3h-7a7 7 0 0 0 0 14h7zm1 0h7a7 7 0 0 1 0 14h-7zM24 18h-7a7 7 0 0 0 0 14h7zM24 33h-7a7 7 0 1 0 7 7z" />
      <circle cx="32" cy="25" r="7" />
    </g>
  ),
  Photoshop: (
    <text x="23" y="36" fontSize="34">
      Ps
    </text>
  ),
  Illustrator: (
    <text x="23" y="36" fontSize="34">
      Ai
    </text>
  ),
  Processing: (
    <g fill="none" stroke="currentColor" strokeWidth="5">
      <path d="M6 15A19 19 0 1 1 25 43M19 29 40 8M8 27l8 8M5 43 16 32" />
    </g>
  ),
  Codex: (
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.6"
    >
      <path d="M12 38A10 10 0 0 1 9 19a15 15 0 0 1 29 0 10 10 0 0 1-2 19Z" />
      <path d="m16 20 5 5-5 5m10 0h6" />
    </g>
  ),
  Trae: (
    <g fill="currentColor">
      <path
        fillRule="evenodd"
        d="m4 13 20-10 20 10v22L24 46 4 35zm6 .5 14 7.2 14-7.2L24 7zm-1 7V31l12 6.5V27zm30 0L27 27v10.5L39 31z"
      />
      <path d="m15 20 19-10 4 2-19 10z" />
    </g>
  ),
  dsh: (
    <text x="23" y="32" fontSize="23" fontStyle="italic">
      dsh
    </text>
  ),
};

export default function Tools({ locale }: { locale: Locale }) {
  const [paused, setPaused] = useState(false);
  const t = copy[locale];
  return (
    <div className="skills" data-paused={paused}>
      <ul aria-label={t.tools}>
        {tools.map((name) => (
          <li key={name} className="tool" aria-label={name}>
            <div className="float">
              <div className="tile">
                <svg
                  viewBox="0 0 48 48"
                  textAnchor="middle"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {marks[name]}
                </svg>
              </div>
            </div>
            <span aria-hidden="true">{name}</span>
          </li>
        ))}
      </ul>
      <button
        className="pause"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? t.play : t.pause}
      >
        <Icon name={paused ? "play" : "pause"} size={19} />
      </button>
    </div>
  );
}
