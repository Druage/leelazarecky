import {Project} from "../types/Project";

export const PROJECTS: Project[] = [
    {
        name: "The MLC Portal",
        slug: "mlc-portal",
        longName: "Music Rights Tools at The Music Licensing Collective",
        description:
            "is where music rightsholders register, match, claim and export their works. I built the Individual Work " +
            "Registration tool on a reusable step-tracked wizard that now powers 7 other guided flows, including Bulk " +
            "Registration, Catalog Transfer, the Overclaim Tool, the Catalog Tool and Songwriter Hub. I also built the " +
            "Songwriter Hub Matching Tool and a redesigned Match History, and cut the worst-case works export from " +
            "almost 3 days to 2 hours.",
        image: {
            src: "/mlc-portal.png",
            height: 756,
            width: 756,
        },
        githubLink: "",
        tags: ["React", "TypeScript", "Redux", "Java", "Spring Boot", "Spring WebFlux", "PostgreSQL", "AWS"],
    },
    {
        name: "Phoenix",
        slug: "phoenix",
        longName: "A Multi-System Emulator",
        description:
            "is a multi-system emulation frontend for playing retro games on emulated consoles. I led the team " +
            "building it as a multi-process C++/QML app with a 60 fps shared-memory OpenGL video pipeline, and worked " +
            "with the RetroArch team to cut audio drift by moving the emulator core to its own thread.",
        image: {
            src: "/phoenix-v2.png",
            height: 700,
            width: 800,
        },
        altImages: ["/phoenix-with-games.png"],
        githubLink: "https://github.com/team-phoenix/Phoenix",
        tags: ["C++", "SQLite", "Emulation", "Qt", "QML", "CMake"],
    },
    {
        name: "RetroQuest",
        slug: "retroquest",
        longName: "A Remote Retrospective Tool",
        description:
            "is an open source, real-time retrospective tool built at FordLabs, for running weekly team retrospectives on what went well and what needs improvement.",
        image: {
            src: "/retroquest/retroquest-team-screen.png",
            height: 500,
            width: 300,
        },
        altImages: [
            "/retroquest/retroquest-login-screen.png",
            "/retroquest/retroquest-team-screen-dark.png",
            "/retroquest/retroquest-team-screen-mobile.png",
        ],
        githubLink: "https://github.com/fordlabs/retroquest",
        tags: ["React.js", "MySQL", "Angular", "Java", "Spring Boot", "Design"],
    },
    {
        name: "Smash ELO Tracker",
        slug: "smash-elo-tracker",
        longName: "Super Smash Bros. Tourney Ranking",
        description:
            "is a ranking tracker for Super Smash Bros. Ultimate games played on work breaks, including custom rule-sets.",
        image: {
            src: "/smash-bros/elo-tracker-main.png",
            height: 500,
            width: 300,
        },
        altImages: [
            "/smash-bros/elo-tracker-add-player-screen.png",
            "/smash-bros/elo-tracker-record-screen.png",
            "/smash-bros/elo-tracker-match-history-screen.png",
            "/smash-bros/elo-tracker-rules-screen.png",
        ],
        githubLink: "",
        tags: ["Java", "Spring Boot", "React.js", "Design"],
    },
    {
        name: "AuthQuest",
        slug: "authquest",
        longName: "An OAuth2 and OpenID Server",
        description:
            "is an inner-source OAuth2 and OpenID Connect server built at FordLabs in Kotlin and Spring Boot, as a replacement for paid services such as Auth0 or Okta.",
        image: {
            src: "/authquest/authquest-dashboard.png",
            height: 500,
            width: 300,
        },

        altImages: [
            "/authquest/authquest-signup-screen.png",
            "/authquest/authquest-verify-account.png",
        ],
        githubLink: "",
        tags: ["Vue.js", "Kotlin", "MySql", "Java", "Spring Boot", "Design"],
    },
];
