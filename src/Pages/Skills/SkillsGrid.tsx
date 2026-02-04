import { useState, useRef, useEffect } from "react";
import { hexToRgba } from "../../Utility/hexToRgba";
import { getLevel } from "./hooks/getFilteredSkills";
import { SkillWithCategory } from "./SkillsContainer";

export function SkillsGrid(props: { filteredSkills: SkillWithCategory[] }) {
    const [isVisible, setIsVisible] = useState(false);
    const [animationKey, setAnimationKey] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);

    // Reset animation when filtered skills change
    useEffect(() => {
        setIsVisible(false);
        setAnimationKey(prev => prev + 1);
    }, [props.filteredSkills]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Small delay to ensure DOM has updated
                    requestAnimationFrame(() => {
                        setIsVisible(true);
                    });
                }
            },
            {
                threshold: 0.1,
                rootMargin: "50px",
            },
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, [animationKey]); // Re-create observer when animation key changes

    return (
        <div className="flex w-full justify-center" ref={cardRef}>
            <div className="flex max-w-7xl flex-wrap justify-center gap-4">
                {props.filteredSkills.map((skill, index) => (
                    <SkillCard
                        key={`${skill.name}-${index}-${animationKey}`}
                        skill={skill}
                        transitionDelay={50 * index}
                        isVisible={isVisible}
                    />
                ))}
            </div>
        </div>
    );
}

function SkillCard({
    skill,
    transitionDelay,
    isVisible,
}: {
    skill: SkillWithCategory;
    transitionDelay?: number;
    isVisible: boolean;
}) {
    const [showTooltip, setShowTooltip] = useState(false);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const skillLevel = getLevel(skill.amt);

    // Close tooltip when clicking outside
    useEffect(() => {
        if (!showTooltip) return;

        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            if (
                tooltipRef.current &&
                cardRef.current &&
                !cardRef.current.contains(event.target as Node)
            ) {
                setShowTooltip(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("touchstart", handleClickOutside);
        };
    }, [showTooltip]);

    const handleCardClick = () => {
        setShowTooltip(!showTooltip);
    };

    return (
        <div
            ref={cardRef}
            className={`relative h-[170px] w-[160px] cursor-pointer rounded-lg border border-primary/50 bg-secondaryBG/70 transition-all duration-200 ease-out hover:border-primary ${
                isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
            } ${showTooltip ? "border-primary" : ""}`}
            style={{
                transitionDelay: (transitionDelay || 0) + "ms",
            }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={handleCardClick}
        >
            <div className="flex h-full flex-col items-center justify-between p-4">
                <div>
                    <img
                        src={skill.icon}
                        alt={skill.name}
                        className="h-12 w-12 object-contain"
                        loading="lazy"
                    />
                </div>

                <p className="text-white text-center font-bold leading-tight">
                    {skill.name}
                </p>

                <div
                    className="flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                        color: skillLevel.color,
                        backgroundColor: hexToRgba(skillLevel.color, 0.2),
                    }}
                >
                    {skillLevel.level}
                </div>
            </div>

            {/* Tooltip */}
            {showTooltip && (
                <div
                    ref={tooltipRef}
                    className="fixed left-4 right-4 top-1/2 z-50 mx-auto max-w-sm -translate-y-1/2 transform md:absolute md:bottom-full md:left-1/2 md:right-auto md:top-auto md:mb-2 md:w-64 md:-translate-x-1/2 md:translate-y-0"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="animate-fadeIn relative">
                        <div className="rounded-lg border border-primary bg-secondaryBG p-4 shadow-2xl backdrop-blur-sm md:bg-secondaryBG md:backdrop-blur-none">
                            <p className="text-white text-sm leading-relaxed md:text-xs">
                                {skill.info}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}