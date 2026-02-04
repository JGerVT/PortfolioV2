import { useState, useEffect } from "react";
import { getCoords } from "../../../Utility/utility";

export function useGetSelectedNav(navItems: string[]) {
    const [selectedNav, setSelectedNav] = useState<string>("Home");

    const offset = 700;

    useEffect(() => {
        const handleScroll = () => {
            // Get bottom of viewport position
            const viewportBottom = window.scrollY + window.innerHeight;

            // Get all sections with their positions
            const sections = navItems
                .slice(1)
                .map((id) => ({
                    id,
                    element: document.querySelector(`#${id}`),
                }))
                .filter((s) => s.element);

            // Find the current section based on viewport bottom position
            let currentSection = "Home";

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section.element) {
                    const sectionTop = getCoords(section.element).top + offset;

                    // Check if bottom of viewport has passed the top of this section
                    if (viewportBottom >= sectionTop) {
                        currentSection = section.id;
                        break;
                    }
                }
            }

            setSelectedNav(currentSection);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll); // Handle viewport resize

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, [navItems]);

    return { selectedNav, navItems };
}
