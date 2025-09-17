import { Header } from "@/components/header";
import { RoadmapGenerator } from "@/components/roadmap-generator";
import { useTranslations } from "next-intl";

export default function RoadmapsPage() {
  const t = useTranslations("Header");
  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      <Header />
      <RoadmapGenerator />
    </main>
  );
}
