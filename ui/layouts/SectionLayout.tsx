import clsx from "clsx";
import type {ReactNode} from "react";

interface Props {
    id?: string;
    children: ReactNode;
    heading?: string;
    mode?: "light" | "dark";
}

function translateColor(color: "light" | "dark", lightColor: string, darkColor: string) {

    if (color === "light") {
        return lightColor
    } else if (color === "dark") {
        return darkColor
    }
    throw new Error("No Color Provided")
}

export default function SectionLayout({id, children, heading, mode = "light"}: Props) {

    // Light sections show the paper wall behind them; dark ones get a faint white wash.
    const calcBgColor = translateColor(mode, "", "bg-white/40")
    const calcColor = translateColor(mode, "text-zinc-700", "text-zinc-700")

    return (
        <div id={id}
             className={clsx("flex flex-col pb-24 justify-center", calcBgColor, calcColor)}>

            {heading &&
                <p className="flex items-center justify-center py-12 text-center text-center text-base text-2xl font-extrabold uppercase tracking-wider">
                    {heading}
                </p>
            }

            {children}
        </div>
    )
}