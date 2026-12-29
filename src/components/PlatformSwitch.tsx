"use client";

import { Fragment } from "react";
import { setPlatform, usePlatform, type Platform } from "@/lib/platform";

const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "windows", label: "Windows" },
  { id: "linux", label: "Linux" },
];

export function PlatformSwitch() {
  const platform = usePlatform();
  return (
    <div className="flex items-center gap-1.5 font-mono text-label tracking-[0.04em] text-text-muted">
      {PLATFORMS.map(({ id, label }, index) => (
        <Fragment key={id}>
          {index > 0 && <span>/</span>}
          <button
            type="button"
            onClick={() => setPlatform(id)}
            className={`cursor-pointer transition-colors ${
              id === platform ? "text-text" : "hover:text-text"
            }`}
          >
            {label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
