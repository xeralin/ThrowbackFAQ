"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlatformSwitch } from "@/components/PlatformSwitch";
import { navItems, normalizePath } from "@/config/nav";
import { BlinkCursor } from "@/components/ui";

export function Topbar() {
  const pathname = normalizePath(usePathname());
  const current = navItems.find((item) => item.href === pathname);

  return (
    <div className="sticky top-0 z-(--z-topbar) flex h-(--topbar-h) items-center border-b border-border bg-surface px-(--page-pad) max-nav:pl-14 max-nav:pr-4">
      <div className="min-w-0 font-mono text-label tracking-[0.04em] text-text-muted">
        <Link href="/" className="transition-colors hover:text-text">
          FAQ
        </Link>
        {" / "}
        <span className="text-text">{current?.label}</span>
        <BlinkCursor />
      </div>
      <div className="ml-auto">
        <PlatformSwitch />
      </div>
    </div>
  );
}
