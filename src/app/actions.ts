"use server";

import { generateInternshipRecommendations } from "@/ai/flows/generate-internship-recommendations";
import { explainRecommendationRationale } from "@/ai/flows/explain-recommendation-rationale";
import { generateCareerRoadmap } from "@/ai/flows/generate-career-roadmap";
import type { InternshipFormData, Recommendation, Roadmap, RoadmapFormData } from "@/lib/types";

export async function getInternshipRecommendations(
  formData: InternshipFormData
): Promise<{ recommendations: Recommendation[] | null; error: string | null }> {
  try {
    const skillsArray = formData.skills.split(",").map((s) => s.trim());

    const recommendationsResult = await generateInternshipRecommendations({
      education: formData.education,
      skills: skillsArray,
      sectorInterests: formData.sectorInterests,
      locationPreferences: formData.locationPreferences,
    });

    if (!recommendationsResult || !recommendationsResult.recommendations) {
      return { recommendations: null, error: "Could not generate recommendations." };
    }

    const candidateProfile = `Education: ${formData.education}, Skills: ${formData.skills}, Interests: ${formData.sectorInterests.join(', ')}, Location: ${formData.locationPreferences}`;

    const recommendationsWithRationale = await Promise.all(
      recommendationsResult.recommendations.map(async (rec) => {
        const internshipDetails = `Title: ${rec.title}, Company: ${rec.company}, Description: ${rec.description}`;
        try {
          const rationaleResult = await explainRecommendationRationale({
            candidateProfile,
            internshipDetails,
          });
          return {
            ...rec,
            rationale: rationaleResult.rationale,
          };
        } catch (rationaleError) {
          console.error(`Error getting rationale for ${rec.title}:`, rationaleError);
          return {
            ...rec,
            rationale: "Could not generate a specific rationale for this match.",
          };
        }
      })
    );

    return { recommendations: recommendationsWithRationale, error: null };
  } catch (error) {
    console.error("Error in getInternshipRecommendations:", error);
    return { recommendations: null, error: "An unexpected error occurred. Please try again." };
  }
}

export async function getCareerRoadmap(
  formData: RoadmapFormData
): Promise<{ roadmap: Roadmap | null; error: string | null }> {
  try {
    const interestsArray = formData.interests.split(",").map((i) => i.trim());
    const result = await generateCareerRoadmap({
      interests: interestsArray,
    });

    if (!result || !result.roadmap) {
      return { roadmap: null, error: "Could not generate a roadmap." };
    }

    return { roadmap: result.roadmap, error: null };
  } catch (error) {
    console.error("Error in getCareerRoadmap:", error);
    return { roadmap: null, error: "An unexpected error occurred. Please try again." };
  }
}
