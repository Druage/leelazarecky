import Image from "next/image"
import Link from "next/link";
import clsx from "clsx";
import type {GetStaticPaths, GetStaticProps} from "next";
import type {ReactNode} from "react";
import {PROJECTS} from "../../ui/data/data";
import {Project as ProjectData, ProjectImage} from "../../ui/types/Project";
import PageMeta from "../../ui/components/PageMeta";

interface Props {
    children?: ReactNode;
    projectName?: string;
    description?: string;
    image?: ProjectImage;
    altImages?: ProjectImage[];
    slug: string;
}

// A screenshot printed and taped to the wall, tilted a little one way or the other.
function Screenshot({image, tilt, priority = false}: { image: ProjectImage; tilt: string; priority?: boolean }) {
    return (
        <figure className={clsx("relative motion-reduce:rotate-0", tilt)}>
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden="true"/>
            <div className="sticker-card p-2 md:p-3">
                <Image
                    className="aspect-[1310/873] w-full rounded-lg bg-zinc-50 object-contain"
                    src={image.src}
                    alt={image.alt}
                    width={1310}
                    height={873}
                    priority={priority}
                />
            </div>
        </figure>
    )
}

function Layout({children, projectName, description, image, altImages, slug}: Props) {
    const src = image?.src;
    return (
        <div>
            <PageMeta
                title={`Lee Lazarecky - ${projectName}`}
                description={`${projectName} ${description}`}
                path={`/project/${slug}`}
                image={src ?? "/profile-square.jpg"}
            />
            <section className={"m-auto max-w-[1300px] px-6 py-12 md:px-12"}>

                <Link href={"/#project-highlights"}
                      className={"inline-block -rotate-2 rounded-md border-2 border-ink bg-white px-3 py-1 font-display text-sm text-ink shadow-hard transition hover:-translate-y-0.5 hover:bg-sticker-yellow motion-reduce:transform-none"}>
                    ← Back to Lee&apos;s site
                </Link>

                <div className="mx-auto max-w-3xl py-16">
                    <h1 className={"text-center"}>
                        <span className="block -rotate-2 font-marker text-2xl text-marker-pink">
                            Project
                        </span>
                        <span className="mt-3 block font-display text-3xl leading-tight text-ink sm:text-5xl">
                            {projectName}
                        </span>
                    </h1>
                    <p className="mt-10 text-lg leading-8 text-zinc-700 md:text-xl">
                        <b className={"marker-highlight text-ink"}>{projectName}</b> {description}
                    </p>

                    <div className="mt-14 space-y-16">
                        {image && <Screenshot image={image} tilt={"-rotate-1"} priority={true}/>}

                        {altImages && altImages.map((it, i) =>
                            <Screenshot key={it.src} image={it} tilt={i % 2 === 0 ? "rotate-1" : "-rotate-1"}/>
                        )}
                    </div>
                </div>

                {children}
            </section>

        </div>
    )
}

// Build one static page per project, with its text in the HTML, so search engines and link previews see it.
export const getStaticPaths: GetStaticPaths = () => ({
    paths: PROJECTS.map(project => ({params: {slug: project.slug}})),
    fallback: false,
});

export const getStaticProps: GetStaticProps<{ project: ProjectData }> = ({params}) => {
    const project = PROJECTS.find(project => project.slug === params?.slug);
    // JSON round trip drops undefined fields (such as a missing altImages), which Next.js cannot serialize.
    return project ? {props: {project: JSON.parse(JSON.stringify(project))}} : {notFound: true};
};

export default function Project({project}: { project: ProjectData }) {
    return (
        <Layout projectName={project.name}
                description={project.description}
                image={project.image}
                altImages={project.altImages}
                slug={project.slug}
        >
        </Layout>
    )
}
