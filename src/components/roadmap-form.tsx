"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { roadmapSchema, type RoadmapFormData } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

type RoadmapFormProps = {
  onSubmit: (data: RoadmapFormData) => void;
  isSubmitting: boolean;
  initialInterests?: string;
};

export function RoadmapForm({ onSubmit, isSubmitting, initialInterests }: RoadmapFormProps) {
  const t = useTranslations("RoadmapForm");
  const form = useForm<RoadmapFormData>({
    resolver: zodResolver(roadmapSchema),
    defaultValues: {
      interests: initialInterests || "",
    },
  });

  useEffect(() => {
    form.setValue("interests", initialInterests || "");
  }, [initialInterests, form]);


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="interests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('interestsLabel')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('interestsPlaceholder')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t('submitting')}
            </>
          ) : (
            t('submit')
          )}
        </Button>
      </form>
    </Form>
  );
}
