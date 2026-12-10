import { setRequestLocale } from "next-intl/server";
import Skills from "@/components/Skills";

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <Skills />;
}