import AboutHero from "@/app/components/about/aboutHero";
import AboutStory from "../components/about/aboutStory";
import AboutExperience from "../components/about/aboutExperience";
import AboutToolkit from "../components/about/aboutToolkit";
import AboutOtherHalf from "../components/about/aboutOtherHalf";

export const metadata = {
  title: "About · Nate Wong",
};

export default function About() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutExperience />
      <AboutToolkit />
      <AboutOtherHalf />
    </main>
  );
}
