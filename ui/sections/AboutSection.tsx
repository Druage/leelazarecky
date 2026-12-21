import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import SectionLayout from "../layouts/SectionLayout";
import NavBar from "../components/NavBar";

// A word in the headline printed on its own tilted sticker.
function StickerWord({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      className={clsx(
        "my-1 inline-block rounded-lg border-[3px] border-ink px-2 shadow-hard motion-reduce:rotate-0",
        className,
      )}
    >
      {children}
    </span>
  );
}

const badgeClass =
  "inline-flex items-center gap-1.5 rounded-full border-[3px] border-ink px-3.5 py-1 text-sm font-extrabold text-ink shadow-hard transition hover:-translate-y-0.5 hover:shadow-hard-lg motion-reduce:transform-none";

export default function AboutSection() {
  return (
    <SectionLayout>
      <NavBar />

      <div className="flex flex-col items-start justify-center gap-20 py-16 align-middle md:items-center md:gap-20 lg:flex-row">
        <div className="relative mx-8 mt-4 w-[200px] shrink-0 -rotate-3 motion-reduce:rotate-0 md:mx-0 md:w-[420px]">
          <span className="tape -left-7 -top-1 -rotate-[35deg]" aria-hidden="true" />
          <span className="tape -right-7 -top-1 rotate-[35deg]" aria-hidden="true" />
          <div className="sticker-card rounded-xl p-2 shadow-hard-xl md:p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded">
              <Image
                src={"/profile.jpg"}
                alt="Photo of Lee Lazarecky"
                fill
                sizes="(min-width: 768px) 400px, 190px"
                priority={true}
                className={"object-cover"}
              />
            </div>
          </div>
          <p
            className="absolute -bottom-12 right-2 rotate-6 font-marker text-lg text-marker-pink md:-bottom-14 md:text-2xl"
            aria-hidden="true"
          >
            ↑ that&apos;s me!
          </p>
        </div>

        <div className={"w-full px-6 md:w-[540px] md:px-0"}>
          <p className="mb-2 inline-block -rotate-2 font-marker text-xl text-marker-blue md:text-2xl">
            Lee Lazarecky
          </p>
          <h1 className={"font-display text-3xl leading-tight text-ink md:text-[40px] md:leading-[1.18]"}>
            Senior full-stack <StickerWord className="-rotate-2 bg-sticker-yellow">engineer</StickerWord>,
            moonlight <StickerWord className="rotate-[1.5deg] bg-sticker-pink">designer</StickerWord>, and{" "}
            <StickerWord className="-rotate-1 bg-sticker-mint">Air Force</StickerWord> veteran.
          </h1>

          <div className={"mt-7 flex flex-wrap justify-items-start gap-4"}>
            <a
              href={"mailto:leelazarecky@gmail.com"}
              className={clsx(badgeClass, "-rotate-3 bg-sticker-yellow")}
              aria-label={"Email Lee Lazarecky"}>

              <FontAwesomeIcon icon={faEnvelope} height={14} width={14} />Email
            </a>

            <Link
              href={"https://github.com/druage"}
              target={"_blank"}
              className={clsx(badgeClass, "rotate-2 bg-white")}
              aria-label={"View Github Profile for Lee Lazarecky"}>

              <FontAwesomeIcon icon={faGithub} height={14} width={14} />Github
            </Link>

            <Link
              href={"https://www.linkedin.com/in/lee-lazarecky-2a588310b/"}
              target={"_blank"}
              className={clsx(badgeClass, "-rotate-1 bg-sticker-blue")}
              aria-label={"View LinkedIn Profile for Lee Lazarecky"}>

              <FontAwesomeIcon icon={faLinkedin} height={14} width={14} />LinkedIn
            </Link>

            <Link
              href={"https://www.instagram.com/leelazarecky/?hl=en"}
              target={"_blank"}
              className={clsx(badgeClass, "rotate-3 bg-sticker-pink")}
              aria-label={"View Instagram Profile for Lee Lazarecky"}>

              <FontAwesomeIcon icon={faInstagram} height={14} width={14} />Instagram
            </Link>
          </div>

          <div className={"w-full space-y-5 py-8 leading-7 text-zinc-800"}>
            <p>
              I&apos;m a{" "}
              <span className={"marker-highlight font-semibold text-ink"}>
                Senior Full-Stack Software Engineer
              </span>{" "}
              based in Ann Arbor, MI, with a strong front-end focus and 9 years
              in React/TypeScript and Java/Spring Boot. I&apos;m also a U.S. Air
              Force veteran.
            </p>

            <p>
              At The Music Licensing Collective, I build music-rights tools end
              to end, from React UIs to Spring APIs and Postgres performance
              tuning.
            </p>

            <p>
              Besides programming I also dabble in UI design for my own projects
              and projects of others that need help.
            </p>

            <p>
              My hobbies include drawing, music, travelling to all places new,
              history podcasts, and audiobooks!{" "}
              <span className={"whitespace-pre"} aria-hidden="true"> 🏖️✏️ᕕ( ᐛ )ᕗ🥾️️⛰</span>
            </p>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
