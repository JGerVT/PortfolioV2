import { useMemo } from "react";
import { SkillWithCategory, TimeFilter } from "../SkillsContainer";

const SKILL_LEVELS = {
    BEGINNER: { level: "Beginner", color: "#7BF453", threshold: 33 },
    INTERMEDIATE: { level: "Intermediate", color: "#537EF4", threshold: 66 },
    ADVANCED: { level: "Advanced", color: "#B280F3", threshold: 100 },
} as const;

export default function useGetFilteredSkills(
    timeFilter: TimeFilter,
    categoryFilter: string,
    skills: SkillWithCategory[],
) {
    // 1. Filter skills based on time to get available categories
    const timeFilteredSkills = useMemo(() => {
        return skills.filter((skill) =>
            timeFilter === "current" ? !skill.previous : skill.previous,
        );
    }, [timeFilter, skills]);

    // Get unique categories from time-filtered skills
    const categories = useMemo(() => {
        const seen = new Map<string, boolean>();
        const unique: string[] = [];

        for (const skill of timeFilteredSkills) {
            if (!seen.has(skill.category)) {
                seen.set(skill.category, true);
                unique.push(skill.category);
            }
        }

        // Only return categories array if there's more than one category
        return unique.length > 1 ? ["all", ...unique] : [];
    }, [timeFilteredSkills]);

    // 2. Filter and sort skills based on time and category
    const filteredSkills = useMemo(() => {
        const filtered = timeFilteredSkills.filter((skill) => {
            const matchesCategory =
                categoryFilter === "all" || skill.category === categoryFilter;
            return matchesCategory;
        });

        // Sort by skill level (descending), then by category (alphabetically)
        return filtered.sort((a, b) => {
            const tierDiff = getSkillTier(b.amt) - getSkillTier(a.amt);
            if (tierDiff !== 0) return tierDiff;

            // If same tier, sort by category
            return a.category.localeCompare(b.category);
        });
    }, [timeFilteredSkills, categoryFilter]);

    return { filteredSkills, categories };
}

// Helper function to get skill tier for sorting
function getSkillTier(amt: number): number {
    if (amt >= SKILL_LEVELS.INTERMEDIATE.threshold) return 3; // Advanced
    if (amt >= SKILL_LEVELS.BEGINNER.threshold) return 2; // Intermediate
    return 1; // Beginner
}

export function getLevel(level: number) {
    if (level < SKILL_LEVELS.BEGINNER.threshold) {
        return SKILL_LEVELS.BEGINNER;
    }
    if (level < SKILL_LEVELS.INTERMEDIATE.threshold) {
        return SKILL_LEVELS.INTERMEDIATE;
    }
    return SKILL_LEVELS.ADVANCED;
}
