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
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Project Highlights
            </h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              A few prominent projects that I am proud to have been a part of.
            </p>
            <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-20">
              {projects.map((project) => {
                const href = projectHref(project);
                const image = (
                  <>
                    <Image
                      fill
                      sizes="(min-width: 1024px) 256px, 224px"
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      className="absolute inset-0 h-full w-full rounded-2xl bg-gray-50 object-cover"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                  </>
                );
                const imageClass = "relative block aspect-square w-56 lg:w-64 lg:shrink-0";
                const chipClass = "relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600";

                return (
                <article
                  key={project.title}
                  className="relative isolate flex flex-col gap-8 lg:flex-row"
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
                          className={`${chipClass} hover:bg-gray-100`}
                        >
                          {project.category.title}
                        </a>
                      ) : (
                        <span className={chipClass}>{project.category.title}</span>
                      )}
                    </div>
                    <div className="group relative max-w-xl">
                      <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900">
                        {href ? (
                          <Link href={href} className="hover:text-gray-600">
                            {project.title}
                          </Link>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className="mt-5 text-sm leading-6 text-gray-600">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-6 flex border-t border-gray-900/5 pt-6">
                      <div className="relative flex items-center gap-x-4">
                        <div className="text-sm leading-6">
                          <p className="font-semibold text-gray-900">
                            {project.project && project.project.href && (
                              <a
                                href={project.project.href}
                                target={"_blank"}
                                rel={"noreferrer"}
                              >
                                <span className="absolute inset-0" />
                                View the code
                              </a>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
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
