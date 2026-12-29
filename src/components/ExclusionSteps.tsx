import type { ReactNode } from "react";

export function ExclusionSteps({ children }: { children: ReactNode }) {
  return (
    <ol>
      <li>
        Open <a href="windowsdefender://exclusions">Exclusions</a> in Windows
        Security
      </li>
      <li>
        Click <strong>Add an exclusion</strong> &gt; <strong>Folder</strong> and{" "}
        {children}
      </li>
    </ol>
  );
}
