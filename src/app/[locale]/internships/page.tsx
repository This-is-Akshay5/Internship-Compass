import { Header } from "@/components/header";
import { InternshipFinder } from "@/components/internship-finder";

export default function InternshipsPage() {
  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      <Header />
      <InternshipFinder />
    </main>
  );
}
