import { useState, useEffect, useMemo } from "react";
import ParentSection from "../../Components/ParentSection";
import { SkillsData, type SkillItem } from "../../Data/skillsData";
import useGetFilteredSkills from "./hooks/getFilteredSkills";
import { FilterControls } from "./FilterControls";
import { SkillsGrid } from "./SkillsGrid";

export type TimeFilter = "current" | "previous";
export type SkillWithCategory = SkillItem & { category: string };

const allSkills = Object.entries(SkillsData).flatMap(([key, categoryData]) =>
    categoryData.skills.map((skill) => ({
        ...skill,
        category: categoryData.header,
    })),
);

/**
 * A page that displays a grid of skills the user is proficient in.
 * The user can filter the skills by time (current or previous) and category.
 * The page also includes a brief description of the skills displayed.
 * @returns A React component representing the Skills page.
 */
export default function SkillsContainer() {
    const [timeFilter, setTimeFilter] = useState<TimeFilter>("current");
    const [categoryFilter, setCategoryFilter] = useState<string>("all");

    const { categories, filteredSkills } = useGetFilteredSkills(
        timeFilter,
        categoryFilter,
        allSkills,
    );

    // Reset category filter when switching time filters if current category is not available
    useEffect(() => {
        if (categories.length > 0 && !categories.includes(categoryFilter)) {
            setCategoryFilter("all");
        }
    }, [categories, categoryFilter]);

    return (
        <ParentSection
            sectionID="Skills"
            topic="Skills"
            secondaryTopic="Tech Stack"
            className="justify-center bg-primary/5"
        >
            <div className="-mt-2 flex flex-col items-center justify-center gap-6 pb-20">
                <FilterControls
                    categories={categories}
                    categoryFilter={categoryFilter}
                    setCategoryFilter={setCategoryFilter}
                    timeFilter={timeFilter}
                    setTimeFilter={setTimeFilter}
                />
                <p className="mb-6 max-w-2xl text-center text-secondaryText">
                    {timeFilter === "current"
                        ? `Core technologies and tools I use regularly to design,
                    develop, and ship applications.`
                        : `Technologies and tools I have used but need to brush up on.`}
                </p>

                {/* Skills Grid */}
                <SkillsGrid filteredSkills={filteredSkills} />

                {filteredSkills.length === 0 && (
                    <p className="py-8 text-secondaryText/60">
                        No skills found for the selected filters.
                    </p>
                )}
            </div>
        </ParentSection>
    );
}