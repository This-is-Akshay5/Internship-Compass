import { z } from "zod";

export const internshipSchema = z.object({
  education: z.string().min(1, "Education level is required."),
  skills: z.string().min(1, "Please enter at least one skill."),
  sectorInterests: z.array(z.string()).min(1, "Please select at least one sector of interest."),
  locationPreferences: z.string().min(1, "Location preference is required."),
});

export type InternshipFormData = z.infer<typeof internshipSchema>;

export const roadmapSchema = z.object({
  interests: z.string().min(1, "Please enter at least one interest."),
});

export type RoadmapFormData = z.infer<typeof roadmapSchema>;

export type Recommendation = {
  title: string;
  company: string;
  description: string;
  relevanceScore: number;
  websiteUrl: string;
  rationale?: string;
};

export type AppState = {
  recommendations: Recommendation[] | null;
  isLoading: boolean;
  error: string | null;
};

export type RoadmapStep = {
  step: number;
  title: string;
  description: string;
  skillsToLearn: string[];
  projectIdeas: string[];
};

export type Roadmap = RoadmapStep[];
