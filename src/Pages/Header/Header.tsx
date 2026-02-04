import React, { useState } from "react";
import Logo from "../../Resources/Logo.svg";
import { SmoothScrollToElement } from "../../Utility/utility";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { useProjectContext } from "../../ProjectProvider";
import { useGetSelectedNav } from "./hooks/useGetSelectedNav";

export default function Header() {
    const { setCurrentProjectViewing } = useProjectContext();
    return (
        <nav
            className="fixed top-0 z-50 flex h-14 w-full select-none items-center justify-center bg-[#0e111dbd] backdrop-blur-lg"
            onClick={() => {
                setCurrentProjectViewing("");
            }}
        >
            <div className="flex h-full grow justify-between px-10 max-sm:px-4">
                <LeftLogo />
                <LinksSection />
                <LinksSectionDropDown />
            </div>
        </nav>
    );
}

function LinksSectionDropDown() {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const { selectedNav } = useGetSelectedNav(navItems);

    return (
        <>
            <button
                className="hidden items-center justify-center max-lg:flex"
                onClick={(e) => {
                    e.stopPropagation();
                    setIsCollapsed(!isCollapsed);
                }}
                aria-label="Toggle menu"
            >
                {isCollapsed ? (
                    <GiHamburgerMenu className="text-primary" size={20} />
                ) : (
                    <IoClose className="text-primary" size={24} />
                )}
            </button>

            {/* Overlay */}
            {!isCollapsed && (
                <div
                    className="fixed inset-0 top-14 bg-black/50 backdrop-blur-sm"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsCollapsed(true);
                    }}
                />
            )}

            {/* Dropdown Menu */}
            <div
                className="fixed right-0 top-14 grid w-64 transition-all duration-300 ease-in-out"
                style={{
                    gridTemplateRows: !isCollapsed ? "1fr" : "0fr",
                }}
            >
                <div className="overflow-hidden">
                    <div className="border-l border-primary/20 bg-[#0e111d] shadow-xl">
                        <ul className="flex flex-col py-2">
                            {navItems.map((nav) =>
                                nav === "Contact" ? (
                                    <MobileContactLink
                                        key={nav}
                                        nav={nav}
                                        onClick={() => setIsCollapsed(true)}
                                    />
                                ) : (
                                    <MobileLinks
                                        key={nav}
                                        title={nav}
                                        selectedNav={selectedNav}
                                        onClick={() => setIsCollapsed(true)}
                                    />
                                ),
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
}

const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact",
];

function LinksSection() {
    const { selectedNav } = useGetSelectedNav(navItems);
    return (
        <ul className="text-gray-300 hidden h-full lg:flex">
            {navItems.map((nav) =>
                nav === "Contact" ? (
                    <ContactLink key={nav} nav={nav} />
                ) : (
                    <Links key={nav} title={nav} selectedNav={selectedNav} />
                ),
            )}
        </ul>
    );
}

function Links(props: { title: string; selectedNav: string }) {
    function onClick() {
        SmoothScrollToElement(props.title);
    }
    return (
        <li
            id={`Link-${props.title}`}
            className={`group border-transparent flex h-[45px] flex-shrink-0 cursor-pointer items-center self-center px-5 lg:border-b-2 ${
                props.selectedNav === props.title
                    ? "border-primary"
                    : "border-[#00000000]"
            }`}
            style={{
                color: props.selectedNav === props.title ? "white" : "",
            }}
            onClick={onClick}
        >
            <p className="text-sm group-hover:text-primary transition-all duration-200">{props.title}</p>
        </li>
    );
}

function MobileLinks(props: {
    title: string;
    selectedNav: string;
    onClick: () => void;
}) {
    function handleClick() {
        SmoothScrollToElement(props.title);
        props.onClick();
    }
    return (
        <li
            className={`flex cursor-pointer items-center border-l-2 px-6 py-3 text-sm transition-colors duration-200 hover:bg-primary/10 ${
                props.selectedNav === props.title
                    ? "border-primary"
                    : "border-[#00000000]"
            }`}
            onClick={handleClick}
        >
            {props.title}
        </li>
    );
}

function LeftLogo() {
    return (
        <div
            className="text-white flex cursor-pointer items-center space-x-1"
            onClick={() => {
                SmoothScrollToElement("Home");
            }}
        >
            <img src={Logo} alt="Logo" className="mr-3 w-[34px]" />
        </div>
    );
}

function ContactLink(props: { nav: string }) {
    return (
        <li
            key={props.nav}
            className="text-white flex h-full flex-1 cursor-pointer items-center px-5"
            onClick={() => SmoothScrollToElement("Contact")}
        >
            <button className="flex h-[36px] cursor-pointer items-center rounded-full bg-primary px-7 transition-all duration-300 ease-out hover:scale-105">
                <p>Contact</p>
            </button>
        </li>
    );
}

function MobileContactLink(props: { nav: string; onClick: () => void }) {
    function handleClick() {
        SmoothScrollToElement("Contact");
        props.onClick();
    }
    return (
        <li className="px-6 py-3">
            <div
                className="text-white flex h-[40px] cursor-pointer items-center justify-center rounded-lg bg-primary transition-all duration-200 hover:bg-primary/90"
                onClick={handleClick}
            >
                <p className="font-medium">Contact</p>
            </div>
        </li>
    );
}
