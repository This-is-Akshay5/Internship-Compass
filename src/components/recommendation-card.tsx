import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Recommendation } from "@/lib/types";
import { ArrowUpRight, Lightbulb } from "lucide-react";
import Link from 'next/link';
import { useTranslations } from "next-intl";

type RecommendationCardProps = {
  recommendation: Recommendation;
};

function getBadgeVariant(score: number): "default" | "secondary" | "outline" {
  if (score > 0.8) return "default";
  if (score > 0.6) return "secondary";
  return "outline";
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const t = useTranslations("RecommendationCard");
  const relevancePercentage = Math.round(recommendation.relevanceScore * 100);

  return (
    <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-grow">
            <CardTitle className="text-lg mb-1">{recommendation.title}</CardTitle>
            <CardDescription>{recommendation.company}</CardDescription>
          </div>
          <Badge variant={getBadgeVariant(recommendation.relevanceScore)} className="whitespace-nowrap shrink-0">
            {t('match', { percentage: relevancePercentage })}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <p className="text-sm text-muted-foreground mb-4 flex-grow">
          {recommendation.description}
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t('relevance')}</span>
            <span>{relevancePercentage}%</span>
          </div>
          <Progress value={relevancePercentage} aria-label={`${relevancePercentage}% match`} />
        </div>
        {recommendation.rationale && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b-0">
              <AccordionTrigger className="text-sm font-medium hover:no-underline [&[data-state=open]>svg]:text-accent-foreground p-2 -m-2 rounded-md hover:bg-secondary">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-accent" />
                  {t('whyMatch')}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pt-2 pl-1">
                {recommendation.rationale}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </CardContent>
       <CardFooter className="bg-muted/30 p-4 border-t">
        <Button asChild className="w-full" variant="outline">
          <Link href={recommendation.websiteUrl} target="_blank">
            {t('viewInternship')}
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
