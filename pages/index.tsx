import type {NextPage} from "next";
import AboutSection from "../ui/sections/AboutSection";
import OpenSourceProjectsSection from "../ui/sections/OpenSourceProjectsSection";
import FooterSection from "../ui/sections/FooterSection";
import SkillsSection from "../ui/sections/SkillsSection";
import PageMeta, {SITE_DESCRIPTION} from "../ui/components/PageMeta";
import OverviewSection from "../ui/sections/OverviewSection";

const Home: NextPage = () => {
    return (
        <div id={"about"}>

            <PageMeta
                title={"Lee Lazarecky"}
                description={SITE_DESCRIPTION}
                path={"/"}
                image={"/profile_image.jpg"}
            />

            <AboutSection/>

            <main className={"w-full border-gray-100"}>
                {/*<SkillsSection/>*/}

                <OverviewSection/>

                <OpenSourceProjectsSection/>

            </main>

            <FooterSection/>
        </div>
    );
};

export default Home;
