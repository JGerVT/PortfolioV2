import React from "react";
import LogoSVG from "../../Resources/Logo.svg";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { SmoothScrollToElement } from "../../Utility/utility";
import ParentSection from "../../Components/ParentSection";

export default function Footer() {
    return (
        <ParentSection
            sectionID="Footer"
            paddingY="0px"
            backgroundColor="black"
        >
            <div className="flex flex-1 flex-col pt-12">
                <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
                    <Logo />
                    <div className="hidden lg:block lg:flex-1" />
                    <Resources />
                    <Links />
                </div>
            </div>
            <div className="flex flex-1 justify-center pb-6 text-center text-sm text-secondaryText/60">
                © {new Date().getFullYear()} Jesse Germain. All rights
                reserved.
            </div>
        </ParentSection>
    );
}

function Logo() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <img src={LogoSVG} alt="Logo" className="w-9" />
                <div>
                    <p className="text-lg font-semibold text-white">Jesse</p>
                    <p className="-mt-2 text-lg font-semibold text-[#6B8BFF]">
                        Germain
                    </p>
                </div>
            </div>
            <p className="max-w-xs text-sm text-secondaryText/70">
                Software developer specializing in full-stack development and
                modern web technologies.
            </p>
        </div>
    );
}

function Resources() {
    return (
        <div className="flex flex-col gap-3">
            <p className="mb-1 text-sm font-semibold text-[#6B8BFF]">
                Attributions
            </p>
            <a
                className="text-sm text-secondaryText transition-colors duration-200 hover:text-white"
                href="https://www.vecteezy.com/free-vector/coder"
                target="_blank"
                rel="noopener noreferrer"
            >
                Coder Vectors by Vecteezy
            </a>
            <a
                className="text-sm text-secondaryText transition-colors duration-200 hover:text-white"
                href="https://react-icons.github.io/react-icons/"
                target="_blank"
                rel="noopener noreferrer"
            >
                React Icons
            </a>
        </div>
    );
}

function Links() {
    return (
        <div className="flex flex-col gap-3">
            <p className="mb-1 text-sm font-semibold text-[#6B8BFF]">Connect</p>
            <div className="flex gap-3">
                <a
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#6B8BFF]/30 bg-[#6B8BFF]/10 text-white transition-all duration-300 hover:scale-110 hover:border-[#6B8BFF]/50 hover:bg-[#6B8BFF]/20"
                    href="https://www.linkedin.com/in/jesse-germain-a6351126b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                >
                    <FaLinkedin size={20} />
                </a>
                <a
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#6B8BFF]/30 bg-[#6B8BFF]/10 text-white transition-all duration-300 hover:scale-110 hover:border-[#6B8BFF]/50 hover:bg-[#6B8BFF]/20"
                    href="https://github.com/JGerVT"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                >
                    <FaGithub size={20} />
                </a>
                <a
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#6B8BFF]/30 bg-[#6B8BFF]/10 text-white transition-all duration-300 hover:scale-110 hover:border-[#6B8BFF]/50 hover:bg-[#6B8BFF]/20"
                    href="mailto:JGermainContact@gmail.com"
                    aria-label="Email"
                >
                    <MdEmail size={20} />
                </a>
            </div>
        </div>
    );
}