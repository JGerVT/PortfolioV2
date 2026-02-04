import React, { useEffect, useRef, useState } from "react";
import { FaDatabase, FaDisplay } from "react-icons/fa6";
import { FaCode } from "react-icons/fa";
import ParentSection from "../../Components/ParentSection";

const data = {
    aboutMeDescription:
        "React and TypeScript developer building cross-platform web and Electron apps with Node.js backends, backed by UI/UX prototyping capabilities in Figma. Focuses on end-to-end delivery—from interface design to database architecture and cloud integration.",
    InfoCards: [
        {
            icon: <FaCode size={26} />,
            name: "Full-Stack",
            description:
                "End-to-end development of web and desktop applications, including frontend UI, backend logic, authentication, and data persistence.",
        },
        {
            icon: <FaDatabase size={22} />,
            name: "UI/UX",
            description:
                "Design and delivery of responsive user interfaces from sketch to production, with a focus on usability, visual clarity, and cross-platform consistency.",
        },
        {
            icon: <FaDisplay size={22} />,
            name: "Desktop",
            description:
                "Development of cross-platform desktop applications using Electron and Tauri, integrating frontend interfaces with backend logic and system APIs.",
        },
    ],
};

export default function AboutMe() {
    return (
        <ParentSection
            sectionID="About"
            topic="About Me"
            secondaryTopic="What I Do"
            description={data.aboutMeDescription}
        >
            <div className="flex flex-wrap justify-center gap-6 pt-16 lg:justify-between">
                {data.InfoCards.map((card, index) => (
                    <InfoCards
                        key={index}
                        icon={card.icon}
                        name={card.name}
                        description={card.description}
                        delay={index * 100}
                    />
                ))}
            </div>
        </ParentSection>
    );
}

function InfoCards(props: {
    icon: React.JSX.Element;
    name: string;
    description: string;
    delay?: number;
}) {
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
                rootMargin: "0px",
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
            className={`flex h-[260px] w-full max-w-[380px] flex-col items-center rounded-lg border border-primary bg-secondaryBG/70 p-4 py-8 text-center transition-all duration-700 ease-out ${
                isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
            }`}
            style={{
                transitionDelay: isVisible ? `${props.delay || 0}ms` : "0ms",
            }}
        >
            <div
                className="mb-4 flex h-[50px] w-[50px] items-center justify-center rounded-lg bg-primary/20 text-primary"
            >
                {props.icon}
            </div>
            <p className="mb-3 text-xl font-bold">{props.name}</p>
            <p className="text-sm leading-relaxed text-secondaryText">
                {props.description}
            </p>
        </div>
    );
}