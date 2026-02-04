import React, { createContext, useState, useContext } from "react";

type ProjectContextType = {
    currentProjectViewing: string;
    setCurrentProjectViewing: React.Dispatch<React.SetStateAction<string>>;
};
// Project Context
const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider(props: { children: React.ReactNode; }) {
    const [currentProjectViewing, setCurrentProjectViewing] = useState("");

    return (
        <ProjectContext.Provider
            value={{
                currentProjectViewing: currentProjectViewing,
                setCurrentProjectViewing: setCurrentProjectViewing,
            }}
        >
            {props.children}
        </ProjectContext.Provider>
    );
}

export const useProjectContext = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};
