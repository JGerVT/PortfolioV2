export type SkillItem = {
    name: string;
    amt: number;
    icon: string;
    info: string;
    previous?: boolean;
};

export type SkillCategory = {
    header: string;
    skills: SkillItem[];
};

export const SkillsData: Record<string, SkillCategory> = {
    frontEnd: {
        header: "Front-End",
        skills: [
            // {
            //     name: "JSX",
            //     amt: 100,
            //     icon: "https://skillicons.dev/icons?i=react",
            //     info: "Over 6 years of expertise in JSX/React for building modern, responsive, and scalable web applications.",
            // },
            {
                name: "HTML5",
                amt: 75,
                icon: "https://skillicons.dev/icons?i=html",
                info: "Over 7 years of experience building websites and applications with HTML, although I primarily use JSX in React.",
            },
            {
                name: "TypeScript",
                amt: 85,
                icon: "https://skillicons.dev/icons?i=ts",
                info: "Proficient in JavaScript and TypeScript, with extensive experience in web and application development.",
            },
            {
                name: "React",
                amt: 80,
                icon: "https://skillicons.dev/icons?i=react",
                info: "Over 6 years of experience developing applications and websites with React.",
            },
            {
                name: "Zustand",
                amt: 70,
                icon: "https://user-images.githubusercontent.com/958486/218346783-72be5ae3-b953-4dd7-b239-788a882fdad6.svg",
                info: "Over 3 years of experience with Zustand for state management in React apps.",
            },
        ],
    },
    backEnd: {
        header: "Backend",
        skills: [
            {
                name: "Electron",
                amt: 70,
                icon: "https://skillicons.dev/icons?i=electron",
                info: "Over 5 years of experience in developing desktop applications using Electron.",
            },
            {
                name: "Node",
                amt: 70,
                icon: "https://skillicons.dev/icons?i=nodejs",
                info: "Solid foundation in Node with experience in backend services and Electron apps.",
            },
            {
                name: "NextJS",
                amt: 35,
                icon: "https://skillicons.dev/icons?i=nextjs",
                info: "Proficient in NextJS for building server-rendered React applications.",
            },
            {
                name: "Express",
                amt: 60,
                icon: "https://skillicons.dev/icons?i=express",
                info: "Foundational knowledge of Express for building server-side applications.",
            },
            {
                name: "Java",
                amt: 30,
                info: "Solid foundation in Java with experience across various projects. While not recently utilized, these skills remain applicable and ready for new challenges.",
                icon: "https://skillicons.dev/icons?i=java",
                previous: true,
            },
            {
                name: "C/C++",
                amt: 15,
                icon: "https://skillicons.dev/icons?i=cpp",
                info: "Brief experience in C/C++ for embedded systems and low-level programming. While not recently utilized, these skills remain applicable and ready for new challenges.",
                previous: true,
            },
        ],
    },
    programming: {
        header: "Programming",
        skills: [
            {
                name: "Python",
                amt: 40,
                icon: "https://skillicons.dev/icons?i=python",
                info: "Solid foundation in Python with experience across various projects.",
                previous: true,
            },
            {
                name: "C#",
                amt: 30,
                icon: "https://skillicons.dev/icons?i=cs",
                info: "Solid foundation in C#. Utilized for small projects and game development in Unity.",
                previous: true,
            },
        ],
    },
    styling: {
        header: "Styling",
        skills: [
            {
                name: "Tailwind CSS",
                amt: 90,
                icon: "https://skillicons.dev/icons?i=tailwind",
                info: "Over 5 years of experience utilizing Tailwind CSS as a utility-first CSS framework.",
            },
            {
                name: "CSS",
                amt: 80,
                icon: "https://skillicons.dev/icons?i=css",
                info: "Over 7 years of experience with CSS.",
            },
            {
                name: "SCSS",
                amt: 80,
                icon: "https://skillicons.dev/icons?i=sass",
                info: "Over 3 years of experience with SCSS.",
            },
            {
                name: "styled components",
                amt: 90,
                icon: "https://skillicons.dev/icons?i=styledcomponents",
                info: "As a major component of my front-end skills, I have over 6 years of experience utilizing styled-components to craft custom, reusable, and maintainable UI components. I am very comfortable with the styled-components API.",
            },
            {
                name: "PyQt",
                amt: 30,
                icon: "https://skillicons.dev/icons?i=qt",
                info: "Over 3 years of Qt and PyQt experience developing desktop applications. Skills remain applicable and ready for new projects.",
                previous: true,
            },
        ],
    },
    design: {
        header: "Design",
        skills: [
            {
                name: "Figma",
                amt: 80,
                icon: "https://skillicons.dev/icons?i=figma",
                info: "Over 4 years of experience with Figma.",
            },
            // {
            //     name: "Adobe Xd",
            //     amt: 70,
            //     icon: "https://skillicons.dev/icons?i=xd",
            //     info: "Over 4 years of experience with Adobe Xd.",
            // },
        ],
    },
    database: {
        header: "Database",
        skills: [
            {
                name: "JSON",
                amt: 100,
                icon: "https://images.icon-icons.com/2107/PNG/512/file_type_light_json_icon_130455.png",
                info: "Over 7 years using JSON for data structures and APIs.",
            },
            {
                name: "PostgreSQL",
                amt: 35,
                icon: "https://skillicons.dev/icons?i=postgres",
                info: "Practical experience with PostgreSQL through Supabase integration.",
            },
            {
                name: "Microsoft SQL",
                amt: 20,
                info: "Foundational understanding of Microsoft SQL, utilized in a few projects small projects during college.",
                icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Microsoft_SQL_Server_2025_icon.svg/960px-Microsoft_SQL_Server_2025_icon.svg.png",
                previous: true,
            },
            {
                name: "NoSQL",
                amt: 20,
                info: "Experience with NoSQL databases.",
                icon: "https://skillicons.dev/icons?i=mongodb",
                previous: true,
            },
        ],
    },
    cloudPlatforms: {
        header: "Cloud Platforms",
        skills: [
            {
                name: "Supabase",
                amt: 60,
                icon: "https://skillicons.dev/icons?i=supabase",
                info: "3 years of experience with Supabase.",
            },
        ],
    },
    otherTools: {
        header: "Other Tools",
        skills: [
            {
                name: "VS Code",
                amt: 90,
                icon: "https://skillicons.dev/icons?i=vscode",
                info: "Over 8 years of experience with VS Code.",
            },
            {
                name: "Git",
                amt: 40,
                icon: "https://skillicons.dev/icons?i=git",
                info: "Version control expertise with Git for collaborative development.",
            },
            {
                name: "Unity Engine",
                amt: 25,
                icon: "https://skillicons.dev/icons?i=unity",
                info: "Game development experience using Unity Engine with C# scripting.",
                previous: true,
            },
            {
                name: "Linux (Arch)",
                amt: 15,
                icon: "https://skillicons.dev/icons?i=linux",
                info: "Foundational understanding of Linux system administration.",
                previous: true,
            },
            {
                name: "Docker",
                amt: 10,
                icon: "https://skillicons.dev/icons?i=docker",
                info: "Practical experience with Docker for containerization.",
            },
        ],
    },
};
