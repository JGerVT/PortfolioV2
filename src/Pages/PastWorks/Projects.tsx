import React, { useState, useEffect, useRef } from "react";
import { projectsData } from "../../Data/projectsData";
import ParentSection from "../../Components/ParentSection";
import { useProjectContext } from "../../ProjectProvider";

export default function Projects() {
    const [visibleCount, setVisibleCount] = useState(6);
    const [minVisible, setMinVisible] = useState(6);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        setVisibleCount(windowWidth > 600 ? 6 : 3);
        setMinVisible(windowWidth > 600 ? 6 : 3);
    }, [windowWidth]);


    const handleLoadMore = () => {
        setVisibleCount((prev) => Math.min(prev + 3, projectsData.length));
    };

    const showLoadMore =
        projectsData.length > minVisible && visibleCount < projectsData.length;



    return (
        <ParentSection
            sectionID="Projects"
            topic="Portfolio"
            secondaryTopic="Projects"
            description="Recent projects that I've worked on utilizing various technologies."
        >
            {/* Project Container */}
            <div className="mt-12 flex flex-wrap items-stretch justify-center gap-8">
                {projectsData.slice(0, visibleCount).map((data, i) => (
                    <Project
                        key={"Project_" + i}
                        screenshot={data.projectImages[0]}
                        type={data.projectTypeDisplay}
                        description={data.projectDescription}
                        name={data.projectName}
                        tech={data.technologies}
                        links={data.projectLinks}
                        index={i}
                    />
                ))}
            </div>

            {/* Load More Button */}
            {showLoadMore && (
                <div className="mt-6 flex justify-center">
                    <button
                        onClick={handleLoadMore}
                        className="relative overflow-hidden rounded-lg border border-[#6B8BFF]/40 bg-[#6B8BFF]/10 px-8 py-3 font-semibold shadow-lg transition-all duration-300 hover:border-[#6B8BFF]/70"
                    >
                        <div className="relative z-10 flex items-center gap-2">
                            Load More Projects
                        </div>
                    </button>
                </div>
            )}
        </ParentSection>
    );
}

function Project(props: {
    screenshot: string;
    type: string;
    description: string;
    name: string;
    tech: string[];
    links?: linkData[];
    index: number;
}) {
    const { setCurrentProjectViewing } = useProjectContext();
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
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
    }, []);

    return (
        <div
            ref={cardRef}
            className={`group w-full max-w-[400px] cursor-pointer overflow-hidden rounded-xl border border-[#6B8BFF]/30 bg-secondaryBG/80 shadow-lg backdrop-blur-sm transition-all duration-500 hover:border-[#6B8BFF]/60  ${
                isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
            }`}
            style={{
                transitionDelay: isVisible ? `${props.index * 100}ms` : "0ms",
            }}
            onClick={() => {
                setCurrentProjectViewing(props.name);
            }}
        >
            {/* Project Image Container */}
            <div className="bg-black/40 relative overflow-hidden">
                <div className="from-black/60 via-transparent to-transparent absolute inset-0 z-10 bg-gradient-to-t opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <img
                    className="pointer-events-none h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{
                        scale: "1.004",
                    }}
                    src={`${process.env.PUBLIC_URL}/img/${props.screenshot}`}
                    alt={props.name}
                />
                {/* Type Badge */}
                <div className="bg-black/60 group-hover:bg-black/80 absolute right-4 top-4 z-20 rounded-full border border-[#6B8BFF]/40 px-3 py-1 text-xs font-medium text-[#6B8BFF] backdrop-blur-md transition-all duration-300 group-hover:border-[#6B8BFF]/70">
                    {props.type}
                </div>
            </div>

            {/* Project Info */}
            <div className="flex flex-col gap-3 p-3 px-5 pb-2">
                <h3 className="text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#6B8BFF]">
                    {props.name}
                </h3>

                <p className="mb-1 line-clamp-3 text-sm leading-relaxed text-secondaryText/80 transition-colors duration-300 group-hover:text-secondaryText">
                    {props.description}
                </p>

                {/* Tags Holder */}
                <div className="flex h-[30px] flex-wrap gap-1 overflow-hidden">
                    {props.tech.map((tech, i) => (
                        <Tag key={"Tag_" + i} name={tech} index={i} />
                    ))}
                </div>

                {/* Links */}
                {props.links && props.links.length > 0 && (
                    <div className="flex items-center gap-1 border-t border-[#6B8BFF]/20 pb-1 pt-2">
                        {props.links.map((link, i) => (
                            <Link
                                key={"Link_" + i}
                                name={link.linkName}
                                link={link.linkURL}
                                icon={link.linkIcon}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

function Tag(props: { name: string; index: number }) {
    return (
        <div className="bg-black/40 flex h-[28px] flex-shrink-0 flex-grow-0 items-center justify-center rounded-full px-4 text-xs font-medium">
            {props.name}
        </div>
    );
}

function Link(props: { name: string; link: string; icon: React.ReactNode }) {
    return (
        <a
            className="group/link relative rounded-lg p-1.5 text-xl text-secondaryText/60 transition-all duration-300 hover:bg-[#6B8BFF]/10 hover:text-[#6B8BFF]"
            href={props.link}
            onClick={(e) => e.stopPropagation()}
            aria-label={props.name}
        >
            <span className="relative z-10">{props.icon}</span>
        </a>
    );
}
