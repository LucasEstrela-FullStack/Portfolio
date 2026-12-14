import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLayout, siteMetadata } from "@/components/layout/site-layout";

export const metadata: Metadata = {
  ...siteMetadata,
  title: {
    default: "Lucas Estrela | Full-stack developer",
    template: "%s | Lucas Estrela",
  },
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
