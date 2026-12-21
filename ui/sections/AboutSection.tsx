import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import SectionLayout from "../layouts/SectionLayout";
import NavBar from "../components/NavBar";

export default function AboutSection() {
  return (
    <SectionLayout>
      <NavBar />

      <div className="flex flex-col items-start justify-center gap-12 py-16 align-middle md:items-center md:gap-24 lg:flex-row">
        <div
          className={
            "relative mx-4 h-[120px] w-[120px] overflow-hidden rounded md:mx-0 md:h-[420px] md:w-[420px]"
          }
        >
          <Image
            src={"/profile_image_410.png"}
            alt="Photo of Lee Lazarecky"
            fill
            sizes="(min-width: 768px) 420px, 120px"
            priority={true}
            className={"rounded-3xl object-fill"}
          />
        </div>

        <div className={"w-full px-4 md:w-[500px] md:px-0"}>
          <h1 className={"mb-4 block text-4xl font-extrabold"}>
            Senior full-stack engineer, moonlight designer, and Air Force veteran.
          </h1>

          <div className={"badgeContainer mt-4 flex flex-wrap justify-items-start gap-4"}>
            <a
              href={"mailto:leelazarecky@gmail.com"}
              className="inline-flex items-center rounded-full bg-zinc-800 px-3 py-0.5 text-sm font-medium text-white hover:underline"
              aria-label={"Email Lee Lazarecky"}>

              <FontAwesomeIcon
                icon={faEnvelope}
                height={16}
                width={16}
                className={"mr-1"}
              />Email
            </a>

            <Link
              href={"https://github.com/druage"}
              target={"_blank"}
              className="inline-flex items-center rounded-full bg-gray-100 px-3 py-0.5 text-sm font-medium text-gray-800 hover:underline"
              aria-label={"View Github Profile for Lee Lazarecky"}>

              <FontAwesomeIcon
                icon={faGithub}
                height={16}
                width={16}
                className={"mr-1"}
              />Github
            </Link>

            <Link
              href={"https://www.linkedin.com/in/lee-lazarecky-2a588310b/"}
              target={"_blank"}
              className="inline-flex items-center rounded-full bg-blue-100 px-3 py-0.5 text-sm font-medium text-blue-800 hover:underline"
              aria-label={"View LinkedIn Profile for Lee Lazarecky"}>

              <FontAwesomeIcon
                icon={faLinkedin}
                height={16}
                width={16}
                className={"mr-1"}
              />LinkedIn
            </Link>

            <Link
              href={"https://www.instagram.com/leelazarecky/?hl=en"}
              target={"_blank"}
              className="inline-flex items-center rounded-full bg-purple-100 px-3 py-0.5 text-sm font-medium text-purple-800 hover:underline"
              aria-label={"View Instagram Profile for Lee Lazarecky"}>

              <FontAwesomeIcon
                icon={faInstagram}
                height={16}
                width={16}
                className={"mr-1"}
              />Instagram
            </Link>
          </div>

          <div className={"w-full py-8"}>
            <p>
              I&apos;m a{" "}
              <span
                className={
                  "decoration- underline decoration-black decoration-1"
                }
              >
                Senior Full-Stack Software Engineer
              </span>{" "}
              based in Ann Arbor, MI, with a strong front-end focus and 9 years
              in React/TypeScript and Java/Spring Boot. I&apos;m also a U.S. Air
              Force veteran.
            </p>

            <br />

            <p>
              At The Music Licensing Collective, I build music-rights tools end
              to end, from React UIs to Spring APIs and Postgres performance
              tuning.
            </p>

            <br />

            <p>
              Besides programming I also dabble in UI design for my own projects
              and projects of others that need help.
            </p>

            <br />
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
