import Image from "next/image"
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
            <section className={"p-12 max-w-[1300px] m-auto"}>

                <div className="relative py-16 bg-white overflow-hidden">
                    <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:h-full lg:w-full">
                        <div className="relative h-full text-lg max-w-prose mx-auto" aria-hidden="true">
                            <svg
                                className="absolute top-12 left-full transform translate-x-32"
                                width={404}
                                height={384}
                                fill="none"
                                viewBox="0 0 404 384"
                            >
                                <defs>
                                    <pattern
                                        id="74b3fd99-0a6f-4271-bef2-e80eeafdf357"
                                        x={0}
                                        y={0}
                                        width={20}
                                        height={20}
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <rect x={0} y={0} width={4} height={4} className="text-gray-200"
                                              fill="currentColor"/>
                                    </pattern>
                                </defs>
                                <rect width={404} height={384} fill="url(#74b3fd99-0a6f-4271-bef2-e80eeafdf357)"/>
                            </svg>
                            <svg
                                className="absolute top-1/2 right-full transform -translate-y-1/2 -translate-x-32"
                                width={404}
                                height={384}
                                fill="none"
                                viewBox="0 0 404 384"
                            >
                                <defs>
                                    <pattern
                                        id="f210dbf6-a58d-4871-961e-36d5016a0f49"
                                        x={0}
                                        y={0}
                                        width={20}
                                        height={20}
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <rect x={0} y={0} width={4} height={4} className="text-gray-200"
                                              fill="currentColor"/>
                                    </pattern>
                                </defs>
                                <rect width={404} height={384} fill="url(#f210dbf6-a58d-4871-961e-36d5016a0f49)"/>
                            </svg>
                            <svg
                                className="absolute bottom-12 left-full transform translate-x-32"
                                width={404}
                                height={384}
                                fill="none"
                                viewBox="0 0 404 384"
                            >
                                <defs>
                                    <pattern
                                        id="d3eb07ae-5182-43e6-857d-35c643af9034"
                                        x={0}
                                        y={0}
                                        width={20}
                                        height={20}
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <rect x={0} y={0} width={4} height={4} className="text-gray-200"
                                              fill="currentColor"/>
                                    </pattern>
                                </defs>
                                <rect width={404} height={384} fill="url(#d3eb07ae-5182-43e6-857d-35c643af9034)"/>
                            </svg>
                        </div>
                    </div>
                    <div className="relative px-4 sm:px-6 lg:px-8">
                        <div className="text-lg max-w-prose mx-auto">
                            <h1>
            <span className="block text-base text-center text-gray-600 font-semibold tracking-wide uppercase">
              Project
            </span>
                                <span
                                    className="mt-2 block text-3xl text-center leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              {projectName}
            </span>
                            </h1>
                            <p className="mt-8 text-xl text-gray-500 leading-8">
                                <b>{projectName}</b> {description}
                            </p>
                        </div>
                        <div className="mt-6 prose prose-indigo prose-lg text-gray-500 mx-auto">
                            {image && <figure>
                                <Image
                                    className="aspect-[1310/873] w-full rounded-lg object-contain"
                                    src={image.src}
                                    alt={image.alt}
                                    width={1310}
                                    height={873}
                                    priority={true}
                                />
                                {/*<figcaption>Depicted is the main application screen when starting the application with no*/}
                                {/*    games imported*/}
                                {/*</figcaption>*/}
                            </figure>}

                            {altImages && altImages.map(it => <figure key={it.src}>
                                <Image
                                    className="aspect-[1310/873] w-full rounded-lg object-contain"
                                    src={it.src}
                                    alt={it.alt}
                                    width={1310}
                                    height={873}
                                />
                                {/*<figcaption>Depicted is the main application screen when starting the application with no*/}
                                {/*    games imported*/}
                                {/*</figcaption>*/}
                            </figure>)}


                        </div>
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