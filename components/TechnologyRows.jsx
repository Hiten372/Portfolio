import { useState } from "react";

import { rows as defaults, iconPath } from "../lib/technologies";

export default function TechnologyRows({ rows = defaults }) {
  const [paused, setPaused] = useState(false);
  if (!rows.some(row => row.length)) return null;
  return (
    <div className="technologies" data-paused={paused}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h4 className="text-sm uppercase font-semibold tracking-wider text-zinc-600 dark:text-zinc-300">
          Core Technologies &amp; Tools
        </h4>
        <button
          type="button"
          className="motion-reduce:hidden grid size-10 shrink-0 place-items-center rounded-full border border-zinc-300 dark:border-white/20 hover:text-violet-500"
          aria-label={
            paused ? "Play technology animation" : "Pause technology animation"
          }
          onClick={() => setPaused(!paused)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-5"
          >
            <path d={paused ? "M6 3v18l15-9Z" : "M5 4h5v16H5zm9 0h5v16h-5z"} />
          </svg>
        </button>
      </div>
      {rows.map((row, index) => row.length > 0 && (
        <div className="tech-window" key={index}>
          <div className="tech-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {row.map(([icon, label], position) => (
                  <li key={position}>
                    <img
                      src={iconPath(icon)}
                      className={
                        ["Express", "Github", "Vercel"].includes(icon)
                          ? "dark:invert"
                          : ""
                      }
                      width="44"
                      height="44"
                      alt=""
                    />
                    {label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
