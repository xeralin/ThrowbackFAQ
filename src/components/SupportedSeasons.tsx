"use client";

import { Fragment, useState } from "react";
import { Prose } from "@/components/Prose";
import type { SeasonRow } from "@/components/SeasonTable";
import { SectionTitle } from "@/components/SectionTitle";
import { CHEVRON_RIGHT, StrokeIcon } from "@/components/StrokeIcon";
import {
  columnItem,
  columnItemActive,
  columnItemIdle,
  columnLabel,
  panel,
} from "@/components/ui";
import { SUPPORT, seasonYear, yearGroups } from "@/config/liberator-builds";

const cell = "flex min-h-8 items-center border-border px-[0.6rem]";

function SeasonRows({ rows }: { rows: SeasonRow[] }) {
  const events = rows.some((row) => row.event);
  return (
    <div className={`mb-5 w-fit max-w-full overflow-x-auto ${panel}`}>
      <div
        className={`grid ${events ? "grid-cols-[repeat(3,max-content)]" : "grid-cols-[repeat(2,max-content)]"}`}
      >
        {rows.map(({ season, operation, event, build }, index) => {
          const line = index > 0 ? "border-t" : "";
          return (
            <Fragment key={build}>
              <div
                className={`${cell} ${line} border-r whitespace-nowrap font-display text-ui font-bold text-text`}
              >
                <span className="text-box-cap">
                  {season} {operation}
                </span>
              </div>
              {events ? (
                <div
                  className={`${cell} ${line} border-r whitespace-nowrap text-[0.78rem] text-text-muted`}
                >
                  <div className="py-1.5">
                    {event?.split(" / ").map((name) => (
                      <span key={name} className="block leading-5">
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className={`${cell} ${line} justify-center`}>
                <code className="code-chip">{build}</code>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function SupportedSeasons() {
  const [year, setYear] = useState(0);
  const groups = yearGroups(SUPPORT);
  return (
    <>
      <SectionTitle>Support</SectionTitle>
      <div className="flex flex-wrap items-start gap-x-4">
        <ul className={`mb-5 w-[150px] p-2 ${panel}`}>
          {groups.map((rows, index) => (
            <li key={rows[0].build}>
              <button
                type="button"
                onClick={() => setYear(index)}
                className={`${columnItem} ${index === year ? columnItemActive : columnItemIdle}`}
              >
                <span className={columnLabel}>Year {seasonYear(rows[0])}</span>
                <StrokeIcon d={CHEVRON_RIGHT} className="size-3.5 shrink-0" />
              </button>
            </li>
          ))}
        </ul>
        <Prose>
          <div className="grid">
            {groups.map((rows, index) => (
              <div
                key={rows[0].build}
                className={`[grid-area:1/1] ${index === year ? "" : "invisible"}`}
              >
                <SeasonRows rows={rows} />
              </div>
            ))}
          </div>
        </Prose>
      </div>
    </>
  );
}
