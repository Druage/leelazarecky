export type ProjectImage = {
    src: string;
    // What the image shows, for screen readers and when it fails to load.
    alt: string;
};

export type Project = {
    name: string;
    longName: string;
    description: string;
    image: ProjectImage & {
        height: number;
        width: number;
    };
    altImages?: ProjectImage[];
    tags: string[];
    githubLink: string;
    slug: string;
};
