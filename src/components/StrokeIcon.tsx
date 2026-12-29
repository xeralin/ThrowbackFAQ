export const CHEVRON_RIGHT = "m9 6 6 6-6 6";

export const PROTON = "m4 17 6-6-6-6M12 19h8";

export function StrokeIcon({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}
