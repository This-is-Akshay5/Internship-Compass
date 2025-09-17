import { RecommendationCard } from "./recommendation-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Recommendation } from "@/lib/types";
import { ServerCrash, Bot } from 'lucide-react';
import { useTranslations } from "next-intl";

type RecommendationListProps = {
  recommendations: Recommendation[] | null;
  isLoading: boolean;
  error: string | null;
};

const LoadingSkeletons = () => (
  <div className="grid gap-6 md:grid-cols-2">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="flex flex-col space-y-3 p-6 border rounded-lg bg-card">
        <div className="flex justify-between items-start">
            <div className="space-y-2 flex-grow">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="h-6 w-1/4 rounded-full" />
        </div>
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    ))}
  </div>
);

const EmptyState = () => {
    const t = useTranslations("RecommendationList");
    return (
        <div className="text-center py-20 px-4 border-2 border-dashed rounded-lg bg-card">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center mb-4">
              <Bot className="w-8 h-8"/>
            </div>
            <h3 className="text-xl font-semibold text-foreground">{t('emptyTitle')}</h3>
            <p className="mt-2 text-md text-muted-foreground">
                {t('emptyDescription')}
            </p>
        </div>
    );
};

const ErrorState = ({ error }: { error: string }) => {
    const t = useTranslations("RecommendationList");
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

export function RecommendationList({ recommendations, isLoading, error }: RecommendationListProps) {
    const t = useTranslations("RecommendationList");
  if (isLoading) {
    return <LoadingSkeletons />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }
  
  if (!recommendations) {
    return <EmptyState />;
  }

  if (recommendations.length === 0) {
    return (
        <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold text-foreground">{t('noRecommendationsTitle')}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                {t('noRecommendationsDescription')}
            </p>
        </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 animate-in fade-in-50 duration-500">
      {recommendations.map((rec, i) => (
        <RecommendationCard key={i} recommendation={rec} />
      ))}
    </div>
  );
}
