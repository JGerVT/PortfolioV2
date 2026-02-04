import CourseWork from "./CourseWork";
import ParentSection from "../../Components/ParentSection";
import Degrees from "./Degrees";

export function Education() {
    
    return (
        <ParentSection
            sectionID="Education"
            topic="Background"
            secondaryTopic="Education"
            description="Academic background and coursework completed."
            className="bg-primary/5"
        >
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {/* Course Work Section */}
                <div className="flex flex-col">
                    <h3 className="text-white mb-6 text-xl font-semibold">
                        Course Work
                    </h3>
                    <CourseWork />
                </div>

                {/* Degrees Section */}
                <Degrees />
            </div>
        </ParentSection>
    );
}
