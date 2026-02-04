import { TimeFilter } from "./SkillsContainer";

export function FilterControls(props: {
    categories: string[];
    categoryFilter: string;
    setCategoryFilter: (category: string) => void;
    timeFilter: TimeFilter;
    setTimeFilter: (filter: TimeFilter) => void;
}) {
    return (
        <div className="flex flex-col items-center gap-7">
            <TimeFilterButtons
                timeFilter={props.timeFilter}
                onFilterChange={props.setTimeFilter}
            />
            {props.categories.length > 0 && (
                <CategoryFilter
                    categories={props.categories}
                    selectedCategory={props.categoryFilter}
                    onCategoryChange={props.setCategoryFilter}
                />
            )}
        </div>
    );
}
function TimeFilterButtons({
    timeFilter,
    onFilterChange,
}: {
    timeFilter: TimeFilter;
    onFilterChange: (filter: TimeFilter) => void;
}) {
    const buttons: Array<{ label: string; value: TimeFilter }> = [
        { label: "Current", value: "current" },
        { label: "Previous", value: "previous" },
    ];

    return (
        <div className="flex gap-3 rounded-lg border border-primary/20 bg-secondaryBG/50 p-1">
            {buttons.map(({ label, value }) => (
                <button
                    key={value}
                    onClick={() => onFilterChange(value)}
                    className={`rounded-md px-6 py-2 font-medium transition-all duration-300 ${
                        timeFilter === value
                            ? "text-white bg-primary"
                            : "text-primary hover:bg-primary/10"
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
function CategoryFilter({
    categories,
    selectedCategory,
    onCategoryChange,
}: {
    categories: string[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}) {
    return (
        <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onCategoryChange(category)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                        selectedCategory === category
                            ? "border border-primary bg-primary/20 text-primary"
                            : "border-transparent border bg-secondaryBG/50 text-secondaryText hover:border-primary/30"
                    } `}
                >
                    {category === "all" ? "All" : category}
                </button>
            ))}
        </div>
    );
}
