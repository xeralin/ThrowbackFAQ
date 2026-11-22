export function ExclusionSteps({ folder }: { folder: string }) {
  return (
    <ol>
      <li>
        Open <a href="windowsdefender://exclusions">Exclusions</a> in Windows
        Security
      </li>
      <li>
        Click <strong>Add an exclusion</strong> &gt; <strong>Folder</strong> and
        select {folder}
      </li>
    </ol>
  );
}
