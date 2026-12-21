import Head from "next/head";

export const SITE_URL = "https://www.leelazarecky.com";

export const SITE_DESCRIPTION =
    "Lee Lazarecky is a senior full-stack engineer in Ann Arbor, MI, with a strong front-end focus and 9 years " +
    "in React/TypeScript and Java/Spring Boot.";

interface Props {
    title: string;
    description: string;
    // Path on this site, e.g. "/project/phoenix".
    path: string;
    // Path of an image in public/, e.g. "/profile-square.jpg".
    image: string;
}

// Title, description and the tags LinkedIn, Slack, iMessage and others read for link previews.
export default function PageMeta({title, description, path, image}: Props) {
    const url = `${SITE_URL}${path}`;
    const imageUrl = `${SITE_URL}${image}`;
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description}/>
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=3"/>
            <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png?v=3"/>
            <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3"/>
            <link rel="canonical" href={url}/>
            <meta property="og:type" content="website"/>
            <meta property="og:site_name" content="Lee Lazarecky"/>
            <meta property="og:title" content={title}/>
            <meta property="og:description" content={description}/>
            <meta property="og:url" content={url}/>
            <meta property="og:image" content={imageUrl}/>
            <meta name="twitter:card" content="summary"/>
            <meta name="twitter:title" content={title}/>
            <meta name="twitter:description" content={description}/>
            <meta name="twitter:image" content={imageUrl}/>
        </Head>
    );
}
