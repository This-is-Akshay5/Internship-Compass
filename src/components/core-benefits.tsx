import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Briefcase, Wallet, IndianRupee, Network } from "lucide-react";

export function CoreBenefits() {
  const t = useTranslations("CoreBenefits");

  const benefits = [
    {
      icon: <Briefcase className="w-10 h-10 text-primary" />,
      description: t("experience"),
    },
    {
      icon: <Wallet className="w-10 h-10 text-primary" />,
      description: t("assistance"),
    },
    {
      icon: <IndianRupee className="w-10 h-10 text-primary" />,
      description: t("grant"),
    },
    {
      icon: <Network className="w-10 h-10 text-primary" />,
      description: t("sectors"),
    },
  ];

  return (
    <section className="mt-16 md:mt-24">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">
          {t.rich("title", {
            span: (chunks) => <span className="text-primary">{chunks}</span>,
          })}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((item, index) => (
          <Card key={index} className="text-center flex flex-col items-center p-6 h-full">
            <CardHeader className="p-0 flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                {item.icon}
              </div>
            </CardHeader>
            <CardContent className="p-0 mt-2 flex-grow flex items-center">
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
