import type { ReactNode } from "react";

export function Entrance({ children }: { children: ReactNode }) {
  return <div className="page-entrance">{children}</div>;
}
