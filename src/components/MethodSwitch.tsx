"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { setMethod, useStoredMethod, type Method } from "@/lib/method";
import { usePlatform } from "@/lib/platform";

const METHODS: { id: Method; label: string }[] = [
  { id: "launcher", label: "Xera's Launcher" },
  { id: "downloader", label: "JVAV's Downloader" },
];

export function MethodSwitch() {
  const method = useStoredMethod();
  const hidden = usePlatform() === "linux";
  const active = useRef<HTMLButtonElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, top: 0, width: 0 });

  useLayoutEffect(() => {
    function remeasure() {
      const el = active.current;
      if (el)
        setIndicator({
          left: el.offsetLeft,
          top: el.offsetTop + el.offsetHeight - 1,
          width: el.offsetWidth,
        });
    }
    remeasure();
    window.addEventListener("resize", remeasure);
    document.fonts.ready.then(remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, [method]);

  return (
    <div
      inert={hidden}
      className={`grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out-cubic ${
        hidden
          ? "mb-0 grid-rows-[0fr] opacity-0"
          : "mb-8 grid-rows-[1fr] opacity-100"
      }`}
    >
      <div className="overflow-hidden">
        <div className="relative flex flex-wrap gap-1 border-b border-border">
          {METHODS.map(({ id, label }) => (
            <button
              key={id}
              ref={id === method ? active : null}
              type="button"
              onClick={() => setMethod(id)}
              className={`px-4 py-2 font-mono text-label uppercase tracking-[0.12em] transition-colors ${
                id === method ? "text-text" : "text-text-muted hover:text-text"
              }`}
            >
              {label}
            </button>
          ))}
          <span
            className="pointer-events-none absolute h-0.5 bg-brand transition-[left,width] duration-300 ease-out"
            style={indicator}
          />
        </div>
      </div>
    </div>
  );
}
