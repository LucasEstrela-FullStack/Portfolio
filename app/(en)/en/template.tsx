import type { ReactNode } from "react";
import { Entrance } from "@/components/ui/entrance";

export default function Template({ children }: { children: ReactNode }) {
  return <Entrance>{children}</Entrance>;
}
