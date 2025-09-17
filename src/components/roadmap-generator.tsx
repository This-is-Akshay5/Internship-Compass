"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import type { Roadmap, RoadmapFormData } from "@/lib/types";
import { getCareerRoadmap } from "@/app/actions";
import { RoadmapForm } from "./roadmap-form";
import { RoadmapDisplay } from "./roadmap-display";
import { useTranslations } from "next-intl";

type RoadmapState = {
  roadmap: Roadmap | null;
  isLoading: boolean;
  error: string | null;
};

export function RoadmapGenerator() {
  const t = useTranslations("RoadmapGenerator");
  const router = useRouter();
  const searchParams = useSearchParams();

  const [state, setState] = useState<RoadmapState>({
    roadmap: null,
    isLoading: false,
    error: null,
  });
  const [interests, setInterests] = useState(searchParams.get("interests") || "");

  const handleSubmit = async (data: RoadmapFormData) => {
    setState({ roadmap: null, isLoading: true, error: null });
    setInterests(data.interests);
    router.push(`?interests=${encodeURIComponent(data.interests)}`, { scroll: false });
    const result = await getCareerRoadmap(data);
    setState({
      roadmap: result.roadmap,
      isLoading: false,
      error: result.error,
    });
  };

  useEffect(() => {
    const interestsQuery = searchParams.get("interests");
    if (interestsQuery && !state.roadmap && !state.isLoading) {
      handleSubmit({ interests: interestsQuery });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-foreground">
          {t.rich("title", {
            span: (chunks) => <span className="text-primary">{chunks}</span>,
          })}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-1">
          <div className="p-6 bg-card rounded-lg border sticky top-24">
            <h2 className="text-xl font-semibold mb-4">{t('interestsTitle')}</h2>
            <RoadmapForm 
              onSubmit={handleSubmit} 
              isSubmitting={state.isLoading}
              initialInterests={interests}
            />
          </div>
        </div>
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6">{t('roadmapTitle')}</h2>
            <RoadmapDisplay
              roadmap={state.roadmap}
              isLoading={state.isLoading}
              error={state.error}
            />
        </div>
      </div>
    </div>
  );
}
