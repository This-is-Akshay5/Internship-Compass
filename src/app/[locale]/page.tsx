import { Header } from "@/components/header";
import { EligibilityCriteria } from "@/components/eligibility-criteria";
import { CoreBenefits } from "@/components/core-benefits";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { CompassIcon } from "@/components/icons";

export default function Home() {
  const tCore = useTranslations("CoreBenefits");
  const t = useTranslations("HomePage");

  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      <Header />
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <CompassIcon className="w-12 h-12 text-primary" />
                </div>
            </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-foreground">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <EligibilityCriteria />
        <CoreBenefits />
        <div className="text-center mt-16">
          <Button variant="link" asChild>
            <Link href="https://pminternship.mca.gov.in/login/" target="_blank">
              {tCore("officialWebsite")}
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
