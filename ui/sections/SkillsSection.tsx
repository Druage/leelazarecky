import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloud, faDesktop, faServer, faToolbox, type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import SectionLayout from "../layouts/SectionLayout";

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
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Skills
                    </h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600">
                        The languages, frameworks and tools I work with day to day.
                    </p>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2">
                        {SKILL_GROUPS.map(group => (
                            <section key={group.name} className="rounded-2xl border border-zinc-200 p-6">
                                <h3 className="flex items-center gap-3 text-sm font-semibold text-zinc-800">
                                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-zinc-100 text-zinc-500">
                                        <FontAwesomeIcon icon={group.icon} className="h-3.5 w-3.5" aria-hidden="true" />
                                    </span>
                                    {group.name}
                                </h3>
                                <ul className="mt-5 flex flex-wrap gap-2">
                                    {group.skills.map(skill => (
                                        <li key={skill}
                                            className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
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
