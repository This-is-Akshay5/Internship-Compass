import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Briefcase, GraduationCap, Target, Users } from "lucide-react";

export function EligibilityCriteria() {
  const t = useTranslations("EligibilityCriteria");

  const criteria = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: t("age.title"),
      description: t("age.description"),
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary" />,
      title: t("jobStatus.title"),
      description: t("jobStatus.description"),
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      title: t("education.title"),
      description: t("education.description"),
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: t("family.title"),
      description: (
        <ul className="list-disc list-inside text-muted-foreground mt-2 text-sm space-y-1">
          <li>{t("family.condition1")}</li>
          <li>{t("family.condition2")}</li>
        </ul>
      ),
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
        {criteria.map((item, index) => (
          <Card key={index} className="text-center flex flex-col items-center p-6">
            <CardHeader className="p-0 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    {item.icon}
                </div>
                <CardTitle className="text-lg text-foreground">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 mt-2">
                {typeof item.description === 'string' ? (
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                ) : (
                    item.description
                )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
