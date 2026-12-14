import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteLayout, siteMetadata } from "@/components/layout/site-layout";

export const metadata: Metadata = {
  ...siteMetadata,
  title: {
    default: "Lucas Estrela",
    template: "%s | Lucas Estrela",
  },
};

export default function PortugueseLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <SiteLayout locale="pt-BR">{children}</SiteLayout>;
}
