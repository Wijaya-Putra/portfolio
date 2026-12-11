import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = { title: "Case study — I Gede Putra Wijaya" };

export default function Page() {
  return <CaseStudy />;
}
