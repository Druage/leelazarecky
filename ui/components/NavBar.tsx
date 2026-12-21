import clsx from "clsx";
import Link from "next/link";
import {Button} from "./Button";
import {ArrowDownIcon} from "./ArrowDownIcon";

// Links take their colour from the section around them, so the bar works on the paper wall and in the dark footer.
export default function NavBar({onDark = false}: { onDark?: boolean }) {
    const linkClass = clsx(
        "font-display text-sm hover:underline decoration-2 underline-offset-4",
        onDark ? "hover:text-sticker-pink" : "hover:text-marker-pink",
    );
    return (
        <header
            className={
                "flex flex-col items-center justify-center gap-x-10 gap-y-3 py-12 md:flex-row"
            }
        >
            <Link href={"/"} className={linkClass}>
                About
            </Link>
            <Link href={"#experience"} className={linkClass}>
                Experience
            </Link>
            <Link href={"#skills"} className={linkClass}>
                Skills
            </Link>
            <Link href={"#project-highlights"} className={linkClass}>
                Project Highlights
            </Link>
            <Button href={"/LeeLazarecky_Resume.pdf"} variant="primary" className={clsx("group w-auto -rotate-1",
                // On the dark footer a black button would vanish, so it turns yellow there.
                onDark && "!border-sticker-yellow !bg-sticker-yellow !text-ink")}>
                Download Resume
                <ArrowDownIcon className="h-4 w-4 stroke-current"/>
            </Button>
        </header>
    );
}
