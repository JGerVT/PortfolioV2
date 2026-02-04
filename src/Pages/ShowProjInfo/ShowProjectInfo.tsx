import React, { useEffect, useRef, useState } from "react";
import { ScrollboxContainer } from "../.././Pages/PastWorks/components/ScrollboxContainer";
import { useProjectContext } from "../../ProjectProvider";
import { projectsData } from "../../Data/projectsData";
import { IoClose } from "react-icons/io5";
import { FaRegCalendar } from "react-icons/fa6";

export function ShowProjectInfo() {
    const { currentProjectViewing, setCurrentProjectViewing } =
        useProjectContext();
    const [projData, setProjData] = useState<ProjectData | undefined>(
        undefined,
    );
    const [isVisible, setIsVisible] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (currentProjectViewing !== "") {
            setProjData(
                projectsData.find(
                    (val) => val.projectName === currentProjectViewing,
                ),
            );

            // Prevent scrolling when showing content
            document.body.style.overflow = "hidden";

            // Trigger animation after a brief delay
            setTimeout(() => setIsVisible(true), 50);
        } else {
            setIsVisible(false);
            document.body.style.overflow = "unset";
        }
    }, [currentProjectViewing]);

    // Exit using Escape key
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setCurrentProjectViewing("");
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [setCurrentProjectViewing]);

    return (
        <div
            // Removed backdrop blur because it's slow on firefox
            className="fixed bottom-0 left-0 right-0 top-0 z-[25] bg-black/95 pt-[140px]"
            style={{
                transition: "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                opacity: currentProjectViewing === "" ? 0 : 1,
                pointerEvents: currentProjectViewing === "" ? "none" : "all",
            }}
            onClick={() => {
                setCurrentProjectViewing("");
            }}
        >
            <div className="ProjectInfo absolute bottom-0 left-0 right-0 top-[62px] overflow-auto pt-6 md:pt-[25px]">
                <CloseBTN containerRef={containerRef} />
                <div
                    ref={containerRef}
                    className={`mx-auto mb-12 w-[92%] max-w-[850px] transition-all duration-500 ${
                        isVisible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                    }`}
                    style={{
                        transitionTimingFunction:
                            "cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                >
                    {currentProjectViewing !== "" && (
                        <>
                            <ImageViewer projectData={projData} />

                            {/* Header Section with Tags and Date */}
                            <div className="mt-8 flex flex-wrap items-start justify-between gap-4 border-b border-primary/20 pb-6">
                                <CreateTechnologies projectData={projData} />
                                {projData?.projectDate && (
                                    <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary/80">
                                        <FaRegCalendar />
                                        {projData?.projectDate}
                                    </div>
                                )}
                            </div>

                            <CreateProjectTitle projectData={projData} />
                            <CreatePageContent projectData={projData} />
                            <CreateLinks projectData={projData} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

function CloseBTN(props: { containerRef?: React.RefObject<HTMLDivElement> }) {
    const [closeBTNPos, setCloseBTNPos] = useState({ x: 0, y: 0 });
    const { setCurrentProjectViewing } = useProjectContext();

    useEffect(() => {
        const handleResize = () => {
            let left =
                props.containerRef?.current?.getClientRects()[0].right || 0;

            if (window.innerWidth < 600) left = left - 55;

            setCloseBTNPos({ x: left + 20, y: 70 });
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, [props.containerRef]);

    return (
        <button
            className="group fixed flex h-[44px] w-[44px] items-center justify-center rounded-full border border-primary/30 bg-[#1f265c]/70 transition-all duration-300 hover:border-primary/60"
            style={{
                left: `${closeBTNPos.x}px`,
                top: `${closeBTNPos.y}px`,
                zIndex: 30,
            }}
            onClick={() => setCurrentProjectViewing("")}
            aria-label="Close project details"
        >
            <IoClose size={24} color="#6B8BFF" />
        </button>
    );
}

function CreateProjectTitle(props: { projectData?: ProjectData }) {
    return (
        <div className="mt-8 flex flex-col">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
                {props.projectData && props.projectData.projectType}
            </p>
            <h1 className="text-white mb-4 text-4xl font-bold tracking-tight md:text-5xl">
                {props.projectData && props.projectData.projectName}
            </h1>
            <p className="whitespace-break-spaces text-base leading-relaxed text-[#cccccc]">
                {props.projectData && props.projectData.projectDescription}
            </p>
        </div>
    );
}

function CreateTechnologies(props: { projectData?: ProjectData }) {
    return (
        <div className="flex flex-wrap gap-2">
            {props.projectData &&
                props.projectData.technologies.map((val, index) => (
                    <div
                        className="text-white rounded-lg border border-primary/30 bg-[#3b61f8]/20 px-4 py-2 text-sm font-medium"
                        key={val}
                        style={{
                            animationDelay: `${index * 50}ms`,
                        }}
                    >
                        {val}
                    </div>
                ))}
        </div>
    );
}

function CreateLinks(props: { projectData?: ProjectData }) {
    return (
        <>
            {props.projectData &&
                props.projectData.projectLinks &&
                props.projectData.projectLinks.length > 0 && (
                    <div className="mt-2 border-t border-primary/20 pt-8">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
                            Project Links
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {props.projectData.projectLinks.map(
                                (val, index) => (
                                    <a
                                        key={index}
                                        className="text-white group inline-flex items-center gap-3 rounded-lg border border-[#3bf880]/40 bg-[#3bf880]/10 px-6 py-3 text-sm font-medium transition-all duration-300 hover:scale-105 hover:border-[#3bf880]/60"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href={val.linkURL}
                                    >
                                        <div className="flex h-[18px] items-center justify-center text-[18px] text-[#3bf880]">
                                            {val.linkIcon}
                                        </div>
                                        <span>{val.linkName}</span>
                                    </a>
                                ),
                            )}
                        </div>
                    </div>
                )}
        </>
    );
}

function CreatePageContent(props: { projectData?: ProjectData }) {
    return (
        <div className="mt-8 space-y-1">
            {props.projectData &&
                props.projectData.textBlocks.map((val, index) => {
                    const contentLines = val.content.split("\n");
                    const newContentLines = contentLines.map(
                        (line, lineIndex) => {
                            if (line.startsWith("- ")) {
                                return (
                                    <li
                                        key={lineIndex}
                                        className="ml-6 text-[#bbbbbb]"
                                    >
                                        {line.slice(2)}
                                    </li>
                                );
                            } else if (line === "") {
                                return <br key={lineIndex} />;
                            } else {
                                return (
                                    <p
                                        key={lineIndex}
                                        className="text-[#bbbbbb]"
                                    >
                                        {line}
                                    </p>
                                );
                            }
                        },
                    );
                    return (
                        <div key={index} className="group space-y-3">
                            <h3 className="text-white text-xl font-semibold">
                                {val.header}
                            </h3>
                            <div className="space-y-2 text-base leading-relaxed">
                                {newContentLines}
                            </div>
                        </div>
                    );
                })}
        </div>
    );
}

function ImageViewer(props: { projectData?: ProjectData }) {
    return (
        <div className="mx-auto max-w-[700px] overflow-hidden rounded-xl border border-primary/30 bg-black/40 shadow-2xl shadow-black/50">
            <ScrollboxContainer
                mainTitle=""
                subTitle=""
                arrowsOnImage
                focusOnInit
            >
                {props.projectData &&
                    props.projectData.projectImages.map((val, index) => (
                        <div
                            key={index}
                            className="flex h-[inherit] w-[inherit] flex-shrink-0 items-center justify-center overflow-hidden"
                        >
                            <img
                                src={`${process.env.PUBLIC_URL}/img/${val}`}
                                alt={`${props.projectData?.projectName} screenshot ${index + 1}`}
                                className="h-full w-full object-contain"
                                style={{
                                    scale: "1.004",
                                }}
                            />
                        </div>
                    ))}
            </ScrollboxContainer>
        </div>
    );
}
