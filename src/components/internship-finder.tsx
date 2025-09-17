"use client";

import { useState } from "react";
import type { InternshipFormData, AppState } from "@/lib/types";
import { getInternshipRecommendations } from "@/app/actions";
import { InternshipForm } from "./internship-form";
import { RecommendationList } from "./recommendation-list";
import { useTranslations } from "next-intl";

export function InternshipFinder() {
  const t = useTranslations("InternshipFinder");
  const [state, setState] = useState<AppState>({
    recommendations: null,
    isLoading: false,
    error: null,
  });

  const handleSubmit = async (data: InternshipFormData) => {
    setState({ recommendations: null, isLoading: true, error: null });
    const result = await getInternshipRecommendations(data);
    setState({
      recommendations: result.recommendations,
      isLoading: false,
      error: result.error,
    });
  };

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
            <h2 className="text-xl font-semibold mb-4">{t('profileTitle')}</h2>
            <InternshipForm onSubmit={handleSubmit} isSubmitting={state.isLoading} />
          </div>
        </div>
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6">{t('recommendationsTitle')}</h2>
            <RecommendationList
              recommendations={state.recommendations}
              isLoading={state.isLoading}
              error={state.error}
            />
        </div>
      </div>
    </div>
  );
}
