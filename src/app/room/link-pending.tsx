"use client";
import { useLinkStatus } from "next/link";

// Inside a <Link>: marks the label the moment it is clicked, so a slow server never looks like a dead button.
export function LinkPending({ children }: { children: React.ReactNode }) {
  const { pending } = useLinkStatus();
  return <span className="link-label" data-pending={pending || undefined} aria-busy={pending || undefined}>{children}</span>;
}
