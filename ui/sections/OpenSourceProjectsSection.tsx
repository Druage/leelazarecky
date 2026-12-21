import SectionLayout from "../layouts/SectionLayout";
import imageRetroquest from "../../public/retroquest/retroquest.png";
import imagePhoenix from "../../public/phoenix_256x256_v2.png";
import imageEloTracker from "../../public/smash-bros/elo-tracker.png";
import imageAuthquest from "../../public/authquest/authquest.png";
import imageFCS from "../../public/fcs_256.png";
import imagePeoplemover from "../../public/peoplemover_256.png";
import imageMlcPortal from "../../public/mlc-portal.png";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

// Background of each project's tech-stack sticker, in turn.
const CHIP_COLORS = ["bg-sticker-yellow", "bg-sticker-mint", "bg-sticker-rose", "bg-sticker-orange", "bg-white"];

const projects = [
  {
    title: "The MLC Portal",
    slug: "mlc-portal",
    description:
      "The tools music rightsholders use to register, match, claim and export their works. I built the Individual Work Registration tool on a reusable step-tracked wizard that now powers 7 other guided flows, and the Songwriter Hub Matching Tool with a redesigned Match History.",
    imageUrl: imageMlcPortal,
    imageAlt: "The MLC Public Work Search page, with tabs to search by work, writer or publisher",
    category: {
      title: "React, TypeScript, Redux, Java, Spring Boot, PostgreSQL",
      href: "https://www.themlc.com/",
    },
  },
  {
    title: "Ford Commercial Solutions",
    slug: "",
    description:
      "A commercial product that manages data about fleet vehicles and helps make that data actionable by the customer.",
    imageUrl: imageFCS,
    imageAlt: "The Ford Telematics dashboard, with a donut chart of a 26-vehicle fleet by model",
    category: {
      title: "Vue.js, Typescript, MySQL",
      // The product site (commercialsolutions.ford.com) no longer exists.
      href: "",
    },
  },
  {
    title: "PEOPLEMOVER",
    slug: "",
    description:
        "Focuses on the people, helping you create and fluidly maintain balanced teams well suited for the product at hand – because we understand that a great team sets the stage for incredible results.",
    imageUrl: imagePeoplemover,
    imageAlt: "PEOPLEMOVER, showing a product team card listing its members and their roles",
    category: {
      title: "React, Typescript, Kotlin, Spring Boot, PostgreSQL",
      // The product site (peoplemover.ford.com) no longer exists; the code is still public.
      href: "https://github.com/FordLabs/peoplemover",
    },
    project: {
      href: "https://github.com/FordLabs/peoplemover"
    }
  },
  {
    title: "Phoenix, A Multi-System Video Game Emulator",
    slug: "phoenix",
    description:
      "A multi-system emulation frontend for playing retro games on emulated consoles. I led the team building it as a multi-process C++/QML app with a 60 fps shared-memory OpenGL video pipeline, and worked with the RetroArch team to cut audio drift.",
    imageUrl: imagePhoenix,
    imageAlt: "Phoenix's library sidebar, listing consoles such as Atari Lynx, Nintendo and Game Boy",
    category: { title: "C++, Qt, QML, OpenGL, Emulation", href: "http://phoenix.vg/" },
    project: {
      href: "https://github.com/team-phoenix/Phoenix",
    },
  },
  {
    title: "RetroQuest",
    slug: "retroquest",
    description:
      "An open source, real-time retrospective tool built at FordLabs, for running weekly team retrospectives on what went well and what needs improvement.",
    imageUrl: imageRetroquest,
    imageAlt: "A RetroQuest board column of happy faces with a box to enter a thought",
    category: {
      title: "Java, Spring Boot, Angular",
      href: "https://github.com/fordlabs/retroquest",
    },
    project: {
      href: "https://github.com/fordlabs/retroquest",
    },
  },
  {
    title: "Smash ELO Tracker",
    slug: "smash-elo-tracker",
    description:
      "Playing Smash Bros. Ultimate during a work break can be fun and a good way to de-stress from the work day. This application helps keep track of custom rule-sets.",
    imageUrl: imageEloTracker,
    imageAlt: "The Ranked Play leaderboard, listing players by rank",
    category: { title: "Java, Spring Boot, React", href: "" },
    project: {
      href: "",
    },
  },
  {
    title: "AuthQuest",
    slug: "authquest",
    description:
      "An inner-source OAuth2 and OpenID Connect server built at FordLabs, as a replacement for paid services such as Auth0 or Okta.",
    imageUrl: imageAuthquest,
    imageAlt: "An AuthQuest email asking a new user to verify their account",
    category: { title: "Kotlin, Spring Boot, Vue.js", href: "" },
    project: {
      href: "",
    },
  },
  // More posts...
];

// Where a project's image and title lead: its own page, else its external site, else nowhere.
function projectHref(project: (typeof projects)[number]): string {
  if (project.slug) return `/project/${project.slug}`;
  return project.category.href;
}

export default function OpenSourceProjectsSection() {
  return (
    <SectionLayout id={"project-highlights"} heading={""} mode={"light"}>
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-4xl">
            <h2 className="sticker-title">
              Project Highlights
            </h2>
            <p className="mt-6 font-marker text-lg text-zinc-700 sm:text-xl">
              A few prominent projects that I am proud to have been a part of.
            </p>
            <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-24">
              {projects.map((project, i) => {
                const href = projectHref(project);
                // Each screenshot is a print taped to the wall, tilted one way then the other.
                const image = (
                  <>
                    <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
                    <span className="sticker-card absolute inset-0 overflow-hidden p-2">
                      <span className="relative block h-full w-full overflow-hidden rounded-lg bg-zinc-50">
                        <Image
                          fill
                          sizes="(min-width: 1024px) 256px, 224px"
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          className="object-cover"
                        />
                      </span>
                    </span>
                  </>
                );
                const imageClass = clsx(
                  "relative block aspect-square w-56 transition motion-reduce:rotate-0 lg:w-64 lg:shrink-0",
                  i % 2 === 0 ? "-rotate-2" : "rotate-2",
                  href && "hover:-translate-y-1 hover:rotate-0 motion-reduce:transform-none",
                );
                const chipClass = clsx(
                  "sticker-chip relative z-10 inline-block",
                  CHIP_COLORS[i % CHIP_COLORS.length],
                );

                return (
                <article
                  key={project.title}
                  className="relative isolate flex flex-col gap-10 lg:flex-row"
                >
                  {href ? (
                    <Link href={href} className={imageClass} tabIndex={-1} aria-hidden="true">
                      {image}
                    </Link>
                  ) : (
                    <div className={imageClass}>{image}</div>
                  )}
                  <div>
                    <div className="flex items-center gap-x-4 text-xs">
                      {project.category.href ? (
                        <a
                          href={project.category.href}
                          target={"_blank"}
                          rel={"noreferrer"}
                          className={clsx(chipClass, "hover:underline")}
                        >
                          {project.category.title}
                        </a>
                      ) : (
                        <span className={chipClass}>{project.category.title}</span>
                      )}
                    </div>
                    <div className="group relative max-w-xl">
                      <h3 className="mt-4 font-display text-xl leading-7 text-ink">
                        {href ? (
                          <Link href={href} className="decoration-sticker-pink decoration-[3px] underline-offset-4 hover:underline">
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="mt-4 text-sm leading-6 text-zinc-700">
                        {project.description}
                      </p>
                    </div>
                    {project.project && project.project.href && (
                      <div className="mt-6 flex border-t-2 border-dashed border-ink/20 pt-6">
                        <a
                          href={project.project.href}
                          target={"_blank"}
                          rel={"noreferrer"}
                          className="inline-block -rotate-1 rounded-md border-2 border-ink bg-white px-3 py-1 font-display text-sm text-ink shadow-hard transition hover:-translate-y-0.5 hover:bg-sticker-yellow motion-reduce:transform-none"
                        >
                          View the code →
                        </a>
                      </div>
                    )}
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
