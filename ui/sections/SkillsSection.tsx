import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloud, faDesktop, faServer, faToolbox, type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import clsx from "clsx";
import SectionLayout from "../layouts/SectionLayout";

// Background of each group's icon sticker, in turn.
const GROUP_COLORS = ["bg-sticker-yellow", "bg-sticker-mint", "bg-sticker-pink", "bg-sticker-blue"];

// Keep in step with the Skills section of the résumé (public/LeeLazarecky_Resume.pdf).
const SKILL_GROUPS: { name: string; icon: IconDefinition; skills: string[] }[] = [
    {
        name: "Frontend",
        icon: faDesktop,
        skills: ["TypeScript", "JavaScript", "React", "Next.js", "Redux", "Vue.js", "TailwindCSS", "CSS Modules", "UI design"],
    },
    {
        name: "Backend",
        icon: faServer,
        skills: ["Java", "Kotlin", "Spring Boot", "Spring WebFlux", "Project Reactor", "R2DBC", "jOOQ", "MyBatis", "SQL",
            "PostgreSQL", "OpenSearch", "Redis"],
    },
    {
        name: "Infrastructure",
        icon: faCloud,
        skills: ["AWS (Lambda, API Gateway, S3, Batch, CloudWatch)", "Terraform", "Datadog", "OpenShift", "Jenkins",
            "Retool", "Git/GitHub"],
    },
    {
        name: "Other",
        icon: faToolbox,
        skills: ["C++", "Qt", "QML", "AI-assisted development (Claude Code)", "Testcontainers", "Pair programming",
            "Test-driven development", "CI/CD"],
    },
];

export default function SkillsSection() {
    return (
        <SectionLayout id={"skills"} mode={"light"}>
            <div className="mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <h2 className="sticker-title">
                        Skills
                    </h2>
                    <p className="mt-6 font-marker text-lg text-zinc-700 sm:text-xl">
                        The languages, frameworks and tools I work with day to day.
                    </p>
                    <div className="mt-10 grid gap-8 sm:grid-cols-2">
                        {SKILL_GROUPS.map((group, i) => (
                            <section key={group.name}
                                     className={clsx("sticker-card p-6 motion-reduce:rotate-0",
                                         i % 2 === 0 ? "-rotate-[0.8deg]" : "rotate-[0.8deg]")}>
                                <h3 className="flex items-center gap-3 font-display text-lg text-ink">
                                    <span className={clsx(
                                        "flex h-9 w-9 flex-none items-center justify-center rounded-lg border-2 border-ink text-ink shadow-hard-sm",
                                        GROUP_COLORS[i % GROUP_COLORS.length])}>
                                        <FontAwesomeIcon icon={group.icon} className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    {group.name}
                                </h3>
                                <ul className="sticker-cycle mt-5 flex flex-wrap gap-2.5">
                                    {group.skills.map(skill => (
                                        <li key={skill} className="sticker-chip">
                                            {skill}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </SectionLayout>
    );
}
