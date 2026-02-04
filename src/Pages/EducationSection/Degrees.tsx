import { FaGraduationCap, FaAward } from "react-icons/fa6";
import Champlain_College_seal from "../../Resources/Champlain_College_seal.png";
import CCV_seal from "../../Resources/ccvSVG.png";
import { useState, useEffect, useRef } from "react";

const degreesData = [
    {
        CollegeName: "Champlain College",
        Date: "Aug 2020 - Dec 2022",
        Degree: "Bachelors of Science (BS)",
        Major: "Software Development",
        GPA: "4.0 / 4.0",
        isHighlighted: true,
        collegeSeal: Champlain_College_seal,
    },
    {
        CollegeName: "Community College of Vermont",
        Date: "Aug 2017 - May 2020",
        Degree: "Associate of Arts (AA)",
        Major: "Liberal Studies",
        GPA: "3.9 / 4.0",
        isHighlighted: false,
        collegeSeal: CCV_seal,
    },
];

export default function Degrees() {
    return (
        <div className="flex flex-col gap-6">
            <h3 className="text-white mb-0 text-xl font-semibold">Degrees</h3>
            {degreesData.map((degree, index) => (
                <Degree key={index} {...degree} index={index} />
            ))}
        </div>
    );
}

function Degree(props: {
    index: number;
    CollegeName: string;
    Date: string;
    Degree: string;
    Major: string;
    GPA: string;
    isHighlighted: boolean;
    collegeSeal?: string;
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
            ref={cardRef}
            className={`transition-all duration-500 ${
                isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
            }`}
            style={{
                transitionDelay: isVisible ? `${props.index * 100}ms` : "0ms",
            }}
        >
            <div className="group overflow-hidden rounded-xl border border-[#6B8BFF]/30 bg-secondaryBG/90 p-6 transition-all duration-300">
                <DegreeHeader {...props} />
                <DegreeDetails {...props} />
            </div>
        </div>
    );
}

function DegreeHeader(props: {
    CollegeName: string;
    Date: string;
    isHighlighted: boolean;
    collegeSeal?: string;
}) {
    return (
        <div className="mb-4 flex items-start gap-4">
            <div className="bg-[#6B8BFF]/15 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-primary">
                {!props.collegeSeal ? (
                    <FaGraduationCap size={24} />
                ) : (
                    <img src={props.collegeSeal} alt="Champlain College Seal" />
                )}
            </div>
            <div className="flex-1">
                <h4 className="text-white text-lg font-bold transition-colors duration-300">
                    {props.CollegeName}
                </h4>
                <p className="text-sm text-secondaryText/70">{props.Date}</p>
            </div>
            {props.isHighlighted && (
                <div className="bg-primary/15 flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-primary">
                    <FaAward size={12} />
                    <span>4.0</span>
                </div>
            )}
        </div>
    );
}

function DegreeDetails(props: { Degree: string; Major: string; GPA: string }) {
    return (
        <div className="space-y-2 border-t border-primary/20 pt-4">
            <div className="flex items-baseline gap-2">
                <span className="text-white min-w-[70px] text-sm font-semibold">
                    Degree
                </span>
                <span className="text-sm text-secondaryText">
                    {props.Degree}
                </span>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-white min-w-[70px] text-sm font-semibold">
                    Major
                </span>
                <span className="text-sm text-secondaryText">
                    {props.Major}
                </span>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-white min-w-[70px] text-sm font-semibold">
                    GPA
                </span>
                <span className="text-sm font-medium text-[#6B8BFF]">
                    {props.GPA}
                </span>
            </div>
        </div>
    );
}
