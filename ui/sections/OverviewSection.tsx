import clsx from "clsx";
import SectionLayout from "../layouts/SectionLayout";
import {CareerTimeline} from "../components/CareerTimeline";
import type {ReactNode} from "react";

// Each stat is a sticker with its own colour and tilt.
function Stat({heading, className, children}: { heading: string; className: string; children: ReactNode }) {
    return (
        <div className={clsx("sticker-card w-64 px-4 py-5 text-center motion-reduce:rotate-0", className)}>
            <h3 className={"mb-2 font-display text-3xl text-ink"}>{heading}</h3>
            <span className={"text-base font-semibold text-ink"}>{children}</span>
        </div>
    )
}

export default function OverviewSection() {

    return (
        <SectionLayout id={"experience"} mode={"light"}>

            <div className="mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <h2 className="sticker-title">Experience</h2>
                </div>
            </div>

            <div className={"flex flex-col w-full justify-center items-center md:flex-row md:items-start gap-16 md:gap-24 pt-14"}>

                <div className={"flex flex-col items-center justify-center gap-8"}>

                    {/* Fixed figures, as on the résumé: computing them from the current year made the prerendered page and the browser disagree. */}
                    <Stat heading={"9+ Years"} className={"-rotate-2 bg-sticker-yellow"}>
                        Full-Stack Experience
                    </Stat>

                    <Stat heading={"6+ Years"} className={"rotate-[1.5deg] bg-sticker-mint"}>
                        <span className={"block"}>U.S. Air Force</span>
                        <span className={"block"}>Aircraft Armament Systems</span>
                    </Stat>

                    <Stat heading={"9 Years"} className={"-rotate-1 bg-sticker-rose"}>
                        <span className={"block"}>Leading Phoenix,</span>
                        <span className={"block"}>a C++ emulator</span>
                    </Stat>

                    <Stat heading={"10+ Years"} className={"rotate-2 bg-sticker-blue"}>
                        <span className={"block"}>Masters League</span>
                        <span className={"block"}>StarCraft II Player</span>
                    </Stat>

                </div>

                <CareerTimeline/>

            </div>

        </SectionLayout>
    );
}
