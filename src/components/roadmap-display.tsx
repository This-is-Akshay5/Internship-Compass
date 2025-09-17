import { Skeleton } from "@/components/ui/skeleton";
import type { Roadmap } from "@/lib/types";
import { ServerCrash, BotMessageSquare, Lightbulb, FolderKanban } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";
import { useTranslations } from "next-intl";

type RoadmapDisplayProps = {
  roadmap: Roadmap | null;
  isLoading: boolean;
  error: string | null;
};

const LoadingSkeletons = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex flex-col space-y-4 p-6 border rounded-lg bg-card">
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-6 w-1/2" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    ))}
  </div>
);

const EmptyState = () => {
    const t = useTranslations("RoadmapDisplay");
    return (
        <div className="text-center py-20 px-4 border-2 border-dashed rounded-lg bg-card">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center mb-4">
              <BotMessageSquare className="w-8 h-8"/>
            </div>
            <h3 className="text-xl font-semibold text-foreground">{t('emptyTitle')}</h3>
            <p className="mt-2 text-md text-muted-foreground">
                {t('emptyDescription')}
            </p>
        </div>
    );
}

const ErrorState = ({ error }: { error: string }) => {
    const t = useTranslations("RoadmapDisplay");
    return (
      <div className="text-center py-16 px-4 bg-destructive/10 rounded-lg">
        <ServerCrash className="mx-auto h-12 w-12 text-destructive" />
        <h3 className="mt-4 text-lg font-semibold text-destructive">{t('errorTitle')}</h3>
        <p className="mt-2 text-sm text-destructive/80">
          {error}
        </p>
      </div>
    );
};

export function RoadmapDisplay({ roadmap, isLoading, error }: RoadmapDisplayProps) {
  const t = useTranslations("RoadmapDisplay");
  if (isLoading) {
    return <LoadingSkeletons />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }
  
  if (!roadmap) {
    return <EmptyState />;
  }

  if (roadmap.length === 0) {
    return (
        <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold text-foreground">{t('noRoadmapTitle')}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                {t('noRoadmapDescription')}
            </p>
        </div>
    );
  }

  return (
    <div className="space-y-3 animate-in fade-in-50 duration-500">
      {roadmap.map((step) => (
        <Accordion type="single" collapsible defaultValue={`item-${step.step}`} key={step.step} className="w-full border rounded-lg px-4 bg-card transition-shadow hover:shadow-md">
            <AccordionItem value={`item-${step.step}`} className="border-b-0">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                            {step.step}
                        </div>
                        <span className="text-left">{step.title}</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4 space-y-6">
                    <p className="text-muted-foreground">{step.description}</p>
                    
                    <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-accent"/>{t('skillsTitle')}</h4>
                        <div className="flex flex-wrap gap-2">
                        {step.skillsToLearn.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2"><FolderKanban className="w-5 h-5 text-accent"/>{t('projectsTitle')}</h4>
                         <ul className="list-disc list-inside text-muted-foreground space-y-1">
                            {step.projectIdeas.map(idea => (
                                <li key={idea}>{idea}</li>
                            ))}
                        </ul>
                    </div>

                </AccordionContent>
            </AccordionItem>
        </Accordion>
      ))}
    </div>
  );
}
