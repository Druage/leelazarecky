import NavBar from "../components/NavBar";
import Link from "next/link";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

// Each link is a round sticker on the dark wall.
const iconClass =
  "flex h-12 w-12 items-center justify-center rounded-full border-2 border-paper text-ink shadow-[3px_3px_0_#f3ede2] transition hover:-translate-y-1 motion-reduce:transform-none";

export default function FooterSection() {
  return (
    <footer className={"bg-ink px-4 pt-24 pb-24 text-paper"}>
      <p className="mb-2 -rotate-2 text-center font-marker text-2xl text-sticker-yellow">
        Thanks for stopping by!
      </p>
      <NavBar onDark />
      <div className={"flex justify-center gap-8"}>
        <a
          href={"mailto:leelazarecky@gmail.com"}
          className={clsx(iconClass, "-rotate-6 bg-sticker-yellow")}
          aria-label={"Email Lee Lazarecky"}>

          <FontAwesomeIcon icon={faEnvelope} height={20} width={20} />

        </a>
        <Link
          href={"https://github.com/druage"}
          target={"_blank"}
          className={clsx(iconClass, "rotate-3 bg-white")}
          aria-label={"View Github Profile for Lee Lazarecky"}>

          <FontAwesomeIcon icon={faGithub} height={20} width={20} />

        </Link>
        <Link
          href={"https://www.instagram.com/leelazarecky/?hl=en"}
          target={"_blank"}
          className={clsx(iconClass, "-rotate-3 bg-sticker-pink")}
          aria-label={"View Instagram Profile for Lee Lazarecky"}>

          <FontAwesomeIcon icon={faInstagram} height={20} width={20} />

        </Link>
        <Link
          href={"https://www.linkedin.com/in/lee-lazarecky-2a588310b/"}
          target={"_blank"}
          className={clsx(iconClass, "rotate-6 bg-sticker-blue")}
          aria-label={"View LinkedIn Profile for Lee Lazarecky"}>

          <FontAwesomeIcon icon={faLinkedin} height={20} width={20} />

        </Link>
      </div>
      <p className="mt-12 text-center text-sm text-zinc-400">
        &copy; {new Date().getFullYear()} Lee Lazarecky. All rights reserved.
      </p>
    </footer>
  );
}
