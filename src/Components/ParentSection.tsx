import React, { ReactNode } from "react";

/**
 * A generic section component that can be used to wrap content.
 *
 * It accepts several props that can be used to customize its appearance and behavior.
 *
 * @param {string} sectionID - The id of the section.
 * @param {ReactNode} children - The content to be rendered inside the section.
 * @param {string} [backgroundColor] - The background color of the section.
 * @param {string} [paddingY] - The padding top and bottom of the section.
 * @param {string} [backgroundIMG] - The background image of the section.
 * @param {number} [backgroundOpacity] - The opacity of the background image.
 * @param {string} [topic] - The topic of the section.
 * @param {string} [secondaryTopic] - The secondary topic of the section.
 * @param {string} [description] - The description of the section.
 * @param {string} [className] - Additional CSS classes to apply to the section.
 */

export default function ParentSection(props: {
    sectionID: string;
    children: ReactNode;
    backgroundColor?: string;
    paddingY?: string;
    backgroundIMG?: string;
    backgroundOpacity?: number;
    topic?: string;
    secondaryTopic?: string;
    description?: string;
    className?: string;
}) {
    return (
        <div
            id={props.sectionID}
            className={
                `relative flex w-full justify-center overflow-hidden text-left ` +
                props.className
            }
            style={{
                backgroundColor:
                    props.backgroundColor !== null ? props.backgroundColor : "",
                paddingTop:
                    props.paddingY !== undefined ? props.paddingY : "100px",
                paddingBottom:
                    props.paddingY !== undefined ? props.paddingY : "100px",
            }}
        >
            <div className="flex w-[90%] max-w-[1400px] flex-col justify-between gap-4 px-14 max-sm:w-[100%] max-sm:px-6">
                {props.topic && (
                    <div className="relative flex w-fit items-center justify-center gap-2 self-center rounded-full bg-primary/25 px-3 py-1 text-sm text-primary md:text-base">
                        {props.topic}
                    </div>
                )}
                {props.secondaryTopic && (
                    <div className="text-white justify-center text-center text-4xl font-bold">
                        {props.secondaryTopic}
                    </div>
                )}
                {props.description && (
                    <div className="text-white px-34 flex w-[900px] max-w-full justify-center self-center text-center text-secondaryText">
                        {props.description}
                    </div>
                )}

                {props.children}
                {/* Background Image */}
                {props.backgroundIMG !== undefined && (
                    <img
                        src={props.backgroundIMG}
                        alt="Past Work Background"
                        className="pointer-events-none absolute bottom-0 left-0 right-0 top-0 h-full w-full select-none object-cover"
                        style={{
                            opacity:
                                props.backgroundOpacity !== undefined
                                    ? `${props.backgroundOpacity}%`
                                    : "100%",
                        }}
                    />
                )}
            </div>
        </div>
    );
}
