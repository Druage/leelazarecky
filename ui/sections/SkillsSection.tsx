import SectionLayout from "../layouts/SectionLayout";

// Keep in step with the Skills section of the résumé (public/LeeLazarecky_Resume.pdf).
const SKILL_GROUPS: { name: string; skills: string[] }[] = [
    {
        name: "Frontend",
        skills: ["TypeScript", "JavaScript", "React", "Next.js", "Redux", "Vue.js", "TailwindCSS", "CSS Modules", "UI design"],
    },
    {
        name: "Backend",
        skills: ["Java", "Kotlin", "Spring Boot", "Spring WebFlux", "Project Reactor", "R2DBC", "jOOQ", "MyBatis", "SQL",
            "PostgreSQL", "OpenSearch", "Redis"],
    },
    {
        name: "Infrastructure",
        skills: ["AWS (Lambda, API Gateway, S3, Batch, CloudWatch)", "Terraform", "Datadog", "OpenShift", "Jenkins",
            "Retool", "Git/GitHub"],
    },
    {
        name: "Other",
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
                    <dl className="mt-10 space-y-8">
                        {SKILL_GROUPS.map(group => (
                            <div key={group.name} className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                                <dt className="w-36 flex-none pt-1.5 text-sm font-semibold text-gray-900">
                                    {group.name}
                                </dt>
                                <dd>
                                    <ul className="flex flex-wrap gap-2">
                                        {group.skills.map(skill => (
                                            <li key={skill}
                                                className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-900/5">
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </SectionLayout>
    );
}
