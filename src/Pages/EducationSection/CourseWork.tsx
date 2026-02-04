import React, { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import {
    CourseData,
    DatabaseData,
    EnglishData,
    MathData,
    ProgrammingData,
    WebDevelopmentData,
} from "../../Data/CourseWorkData";

const data: CourseData[] = [
    ProgrammingData,
    WebDevelopmentData,
    DatabaseData,
    MathData,
    EnglishData,
];

export default function CourseWork() {
    return (
        <div id="CourseWorkContainer" className="space-y-3 ">
            {data.map((data, i) => (
                <AccordionWrapper
                    courseData={data}
                    index={i}
                    key={"Accordion_" + data.name}
                />
            ))}
        </div>
    );
}

function AccordionWrapper(props: { courseData: CourseData; index: number }) {
    const [isCollapsed, setIsCollapsed] = useState(true);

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
                rootMargin: "-50px",
            },
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            className={`transition-all duration-500 ${
                isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
            }`}
            style={{
                transitionDelay: isVisible ? `${50 * props.index}ms` : "0ms",
            }}
            ref={cardRef}
        >
            <div
                className={`group overflow-hidden rounded-xl border border-[#6B8BFF]/30 bg-secondaryBG/90 transition-all duration-300 hover:border-[#6B8BFF]/50`}
            >
                <HeaderButton
                    isCollapsed={isCollapsed}
                    setIsCollapsed={setIsCollapsed}
                    courseData={props.courseData}
                />
                <div
                    className="accordionWrapper grid w-full transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: !isCollapsed ? "1fr" : "0fr" }}
                >
                    <div className="accordionInnerContent overflow-hidden bg-primaryBG/80">
                        <div className="border-t border-[#6B8BFF]/20">
                            <CreateCourseWork courseData={props.courseData} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function HeaderButton(props: {
    isCollapsed: boolean;
    setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
    courseData: CourseData;
}) {
    return (
        <button
            onClick={() => {
                props.setIsCollapsed(!props.isCollapsed);
            }}
            className="flex h-[56px] w-full cursor-pointer select-none items-center gap-4 px-5 transition-all duration-300 hover:bg-[#6B8BFF]/5"
        >
            <FaChevronDown
                className="shrink-0 text-[#6B8BFF] transition-transform duration-300"
                size={16}
                style={{
                    transform: props.isCollapsed
                        ? "rotate(-90deg)"
                        : "rotate(0deg)",
                }}
            />
            <p className="text-white flex-1 text-left text-base font-semibold">
                {props.courseData.name}
            </p>
            <div className="bg-[#6B8BFF]/15 rounded-full px-3 py-1 text-xs font-medium text-[#6B8BFF]">
                {props.courseData.data.reduce(
                    (acc, curr) => acc + curr.CourseData.length,
                    0,
                )}{" "}
                courses
            </div>
        </button>
    );
}

function CreateCourseWork(props: { courseData: CourseData }) {
    return (
        <div className="px-5 py-4">
            {props.courseData.data.map((data, i) => {
                return (
                    <div
                        className="mb-4 last:mb-0"
                        key={"CreateCourseWork_" + i}
                    >
                        <p className="mb-2 text-sm font-semibold text-[#6B8BFF]">
                            {data.CourseLocation}
                        </p>
                        <div className="space-y-1.5">
                            {data.CourseData.map((courseData_, j) => {
                                return (
                                    <div
                                        className="hover:text-white flex items-center justify-between text-sm transition-colors duration-200"
                                        key={"CreateCourseWorkSub_" + j}
                                    >
                                        {courseData_.link !== undefined ? (
                                            <a
                                                className="hover:text-white cursor-pointer pl-4 text-secondaryText underline decoration-[#6B8BFF]/30 underline-offset-2 transition-all duration-200 hover:decoration-[#6B8BFF]"
                                                href={courseData_.link!}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {courseData_.courseName}
                                            </a>
                                        ) : (
                                            <p className="pl-4 text-secondaryText">
                                                {courseData_.courseName}
                                            </p>
                                        )}

                                        <p className="pl-6 text-secondaryText/60 max-sm:hidden">
                                            {courseData_.courseTime}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
