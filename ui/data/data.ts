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
            alt: "The MLC Public Work Search page, with tabs to search by work, writer or publisher",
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
            alt: "Phoenix's game library, with a sidebar of consoles from Atari Lynx to Sony PlayStation and a drag-and-drop area for adding games",
            height: 700,
            width: 800,
        },
        altImages: [
            {
                src: "/phoenix-with-games.png",
                alt: "Phoenix showing two imported NES games, The Legend of Zelda and Super Mario Bros. 3, as box art",
            },
        ],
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
            alt: "A RetroQuest board with happy, neutral and sad columns of team thoughts, each with star votes, beside an Action Items column",
            height: 500,
            width: 300,
        },
        altImages: [
            {
                src: "/retroquest/retroquest-login-screen.png",
                alt: "RetroQuest's login page, with board name and password fields beside a grid of the project's code contributors",
            },
            {
                src: "/retroquest/retroquest-team-screen-dark.png",
                alt: "The RetroQuest board in dark mode, with thoughts in three columns and action items assigned to team members",
            },
            {
                src: "/retroquest/retroquest-team-screen-mobile.png",
                alt: "The RetroQuest board on a phone, showing one column of thoughts at a time",
            },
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
            alt: "The Ranked Play leaderboard, listing players by rank with their ELO score, games played, wins, losses and win percentage",
            height: 500,
            width: 300,
        },
        altImages: [
            {
                src: "/smash-bros/elo-tracker-add-player-screen.png",
                alt: "The Add Player dialog, with a single name field",
            },
            {
                src: "/smash-bros/elo-tracker-record-screen.png",
                alt: "Recording a match, with Winner and Loser fields and Cancel and Record buttons",
            },
            {
                src: "/smash-bros/elo-tracker-match-history-screen.png",
                alt: "A player's Match History card, showing their rank, ELO score and record against each rival",
            },
            {
                src: "/smash-bros/elo-tracker-rules-screen.png",
                alt: "The Rules card: \"try hard\" rules only, 1 vs 1 combat, and be honest",
            },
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
            alt: "AuthQuest's Application Dashboard, with a form to register a new application and a list of registered applications",
            height: 500,
            width: 300,
        },
        altImages: [
            {
                src: "/authquest/authquest-signup-screen.png",
                alt: "AuthQuest's Sign Up page, for registering with an email address and password",
            },
            {
                src: "/authquest/authquest-verify-account.png",
                alt: "AuthQuest's account verification email, with a Verify Account button",
            },
        ],
        githubLink: "",
        tags: ["Vue.js", "Kotlin", "MySql", "Java", "Spring Boot", "Design"],
    },
];
