import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { ContactForm } from "./ContactForm";
import ParentSection from "../../Components/ParentSection";

export default function Contact() {
    return (
        <ParentSection
            sectionID="Contact"
            topic="Get In Touch"
            secondaryTopic="Contact"
            description="For any inquiries, work-related matters, or potential collaboration opportunities, feel free to reach out."
        >
            <div className="mt-12 flex flex-col gap-12 lg:flex-row">
                <div className="flex-1">
                    <ContactForm />
                </div>
                <div className="w-full lg:w-80">
                    <ContactMeInfo />
                </div>
            </div>
        </ParentSection>
    );
}

const ContactInfoData = [
    {
        icon: <IoLocationSharp size={18} />,
        label: "Location",
        text: "USA, Vermont",
        link: "",
    },
    {
        icon: <MdEmail size={18} />,
        label: "Email",
        text: "JGermainContact@gmail.com",
        link: "mailto:JGermainContact@gmail.com",
    },
    {
        icon: <FaGithub size={18} />,
        label: "GitHub",
        text: "JGerVT",
        link: "https://github.com/JGerVT",
    },
    {
        icon: <FaLinkedin size={18} />,
        label: "LinkedIn",
        text: "Jesse Germain",
        link: "https://www.linkedin.com/in/jesse-germain-a6351126b/",
    },
];

function ContactMeInfo() {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">
                Contact Information
            </h3>
            <div className="space-y-4">
                {ContactInfoData.map((data, i) => (
                    <ContactLink
                        key={"ContactLink_" + i}
                        icon={data.icon}
                        label={data.label}
                        text={data.text}
                        link={data.link}
                    />
                ))}
            </div>
        </div>
    );
}

function ContactLink(props: {
    icon: React.JSX.Element;
    label: string;
    text: string;
    link: string;
}) {
    const content = (
        <>
            <div className="flex items-center gap-3 text-primary">
                {props.icon}
                <span className="text-sm font-medium">{props.label}</span>
            </div>
            <p className="mt-1 text-sm text-secondaryText">{props.text}</p>
        </>
    );

    if (props.link && props.link !== "") {
        return (
            <a
                className="block transition-transform duration-300 hover:translate-x-1"
                href={props.link}
                target="_blank"
                rel="noopener noreferrer"
            >
                {content}
            </a>
        );
    }

    return <div>{content}</div>;
}