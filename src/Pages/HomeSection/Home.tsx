import React, { useEffect, useState } from "react";
import { HomeBackground } from "./HomeBackground";
import { SmoothScrollToElement } from "../../Utility/utility";
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import ParentSection from "../../Components/ParentSection";

export default function Home() {
    return (
        <div
            id="Home"
            className="relative h-[100vh] max-h-[1080px] min-h-[600px] w-full max-w-[1920px] overflow-hidden bg-[#121723]"
        >
            <div className="flex h-full items-center">
                <ParentSection sectionID="HomeSection" key={"Home"}>
                    <MainContent />
                </ParentSection>
            </div>
            <ScrollPrompt />
            <HomeBackground />
        </div>
    );
}

function MainContent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger animations after component mounts
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="text-white flex h-full w-full flex-1 flex-col items-center justify-center gap-4 px-4 md:gap-6">
            {/* Available for work badge - animates first */}
            <AvailableWork isVisible={isVisible} transitionDelay="0ms" />

            {/* Main heading - animates second */}
            <MainHeading isVisible={isVisible} transitionDelay="150ms" />

            {/* Description - animates third */}
            <Description isVisible={isVisible} transitionDelay="300ms" />

            {/* Social icons - animates fourth */}
            <SocialIcons isVisible={isVisible} transitionDelay="450ms" />

            {/* Buttons - animates last */}
            <Buttons isVisible={isVisible} transitionDelay="600ms" />
        </div>
    );
}

function AvailableWork(props: { isVisible: boolean; transitionDelay: string }) {
    return (
        <div
            className={`transition-all duration-700 ease-out ${
                props.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: props.transitionDelay }}
        >
            <div className="relative inline-block">
                {/* Soft outer glow */}
                <div
                    className="absolute inset-0 -m-2 animate-pulse rounded-full bg-primary/10 blur-md"
                    style={{ animationDuration: "2s" }}
                />

                {/* Main badge */}
                <div className="relative flex items-center justify-center gap-2 rounded-full border border-primary bg-primary/25 px-3 py-1 text-sm md:text-base">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                    Available for work
                </div>
            </div>
        </div>
    );
}

function MainHeading(props: { isVisible: boolean; transitionDelay: string }) {
    return (
        <div
            className={`text-center text-6xl transition-all duration-700 ease-out md:text-6xl ${
                props.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: props.transitionDelay }}
        >
            Hi, I'm <span className="text-primary">Jesse Germain</span>
        </div>
    );
}

function Description(props: { isVisible: boolean; transitionDelay: string }) {
    return (
        <div
            className={`w-full max-w-[700px] px-2 text-center text-sm transition-all duration-700 ease-out md:text-base ${
                props.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: props.transitionDelay }}
        >
            I'm a <span className="text-primary">full-stack developer</span>{" "}
            with a focus on building modern, professional applications that
            solve real-world problems.
        </div>
    );
}

const ContactInfoData = [
    {
        icon: <FaGithub size={"20px"} />,
        text: "GitHub",
        link: "https://github.com/JGerVT",
    },
    {
        icon: <FaLinkedin size={"20px"} />,
        text: "LinkedIn",
        link: "https://www.linkedin.com/in/jesse-germain-a6351126b/",
    },
    {
        icon: <MdEmail size={"20px"} />,
        text: "Email",
        link: "mailto:JGermainContact@gmail.com",
    },
];

function SocialIcons(props: { isVisible: boolean; transitionDelay: string }) {
    return (
        <div
            className={`flex items-center justify-center gap-6 text-lg transition-all duration-700 ease-out md:gap-8 ${
                props.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: props.transitionDelay }}
        >
            {ContactInfoData.map((data, index) => (
                <a
                    key={index}
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-all duration-300 ease-out hover:scale-110 hover:text-primary"
                >
                    {data.icon}
                </a>
            ))}
        </div>
    );
}

function Buttons(props: { isVisible: boolean; transitionDelay: string }) {
    return (
        <div
            className={`flex w-full max-w-[400px] flex-col items-center justify-center gap-4 transition-all duration-700 ease-out sm:flex-row ${
                props.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: props.transitionDelay }}
        >
            <button
                className="w-full rounded-full bg-primary px-6 py-3 text-sm transition-all duration-300 ease-out hover:scale-105 hover:shadow-lg hover:shadow-primary/25 sm:w-auto md:text-base"
                onClick={() => {
                    SmoothScrollToElement("Contact");
                }}
            >
                Get in Touch
            </button>
            <button
                className="w-full rounded-full border border-primary px-6 py-3 text-sm transition-all duration-300 ease-out hover:scale-105 hover:bg-primary/10 sm:w-auto md:text-base"
                onClick={() => {
                    SmoothScrollToElement("Projects");
                }}
            >
                View Projects
            </button>
        </div>
    );
}

function ScrollPrompt() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Delay scroll prompt appearance
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className={`absolute bottom-6 left-1/2 right-1/2 h-6 w-6 -translate-x-1/2 self-center transition-opacity duration-700 ${
                isVisible ? "opacity-40" : "opacity-0"
            }`}
        >
            <svg
                className="absolute inset-0 animate-bounce"
                style={{ animationDuration: "2s" }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            >
                <path d="M6 9 L12 15 L18 9" />
            </svg>
        </div>
    );
}
