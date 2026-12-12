import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { projects } from "@/content/projects";

// Every page is prerendered and depends fully on the slug, so there is no shared shell to show first.
export const instant = false;

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? { title: `${p.en.title} — I Gede Putra Wijaya`, description: p.en.summary }
    : { title: "Case study" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return <CaseStudy slug={slug} />;
}
