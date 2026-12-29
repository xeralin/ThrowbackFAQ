import type { ReactNode } from "react";

const variants = {
  notice:
    "border-l-notice-edge bg-notice-bg text-notice-text [&_code]:border-notice-border [&_code]:bg-notice-bg-strong [&_code]:text-notice-code [&_a]:text-notice-link [&_a:hover]:text-notice-link-hover",
  error:
    "border-l-brand bg-error-bg text-error-text [&_code]:border-error-border [&_code]:bg-error-bg-strong [&_code]:text-error-code [&_a]:text-error-link [&_a:hover]:text-error-link-hover",
};

export function Note({
  children,
  variant = "notice",
  className = "",
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <div
      className={`w-fit select-text rounded-r-sm border-l-[3px] px-[0.4rem] text-ui leading-normal [--cap-pad:0.35rem] text-box-cap ${variants[variant]} [&_a]:underline [&_strong]:font-semibold [&_strong]:text-inherit ${className}`}
    >
      {children}
    </div>
  );
}
