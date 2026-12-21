import SectionLayout from "../layouts/SectionLayout";
import {CareerTimeline} from "../components/CareerTimeline";
import type {ReactNode} from "react";

function Skill(heading: string, subHeading: ReactNode) {
    return (
        <div className={"p-2 text-center"}>
            <h1 className={"font-extrabold mb-3 text-2xl"}>{heading}</h1>
            <span className={"text-lg font-normal"}>{subHeading}</span>
        </div>
    )
}

export default function OverviewSection() {

    return (
        <SectionLayout id={"experience"} mode={"light"}>

                <div className={"flex flex-col w-full justify-center items-center md:flex-row gap-24 pt-20"}>

                    <div className={"flex flex-col items-center justify-center gap-10"}>

                        {/* Fixed figures, as on the résumé: computing them from the current year made the prerendered page and the browser disagree. */}
                        {Skill("9+ Years", "Full-Stack Experience")}

                        {Skill("6+ Years",
                            <>
                                <span className={"block"}>U.S. Air Force</span>
                                <span className={"block"}>Aircraft Armament Systems</span>
                            </>
                        )}

                        {Skill("8+ Years",
                            <>
                                <span className={"block"}>Leading Phoenix,</span>
                                <span className={"block"}>a C++ emulator</span>
                            </>
                        )}

                        {Skill("10+ Years",
                            <>
                                <span className={"block"}>Masters League</span>
                                <span className={"block"}>StarCraft II Player</span>
                            </>
                        )}

                    </div>

                    <CareerTimeline/>

                </div>



        </SectionLayout>
    );
}