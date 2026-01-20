import type { HTMLAttributes } from "react";

export const Tag = ({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={`tag inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-text ${className}`}
    {...props}
  />
);
