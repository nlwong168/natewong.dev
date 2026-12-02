import HomeHero from "./components/home/homeHero";
import HomeSelectedWork from "./components/home/homeSelectedWork";

export const metadata = {
  title: "Nate Wong · Frontend Developer & Photographer",
};

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeSelectedWork />
    </main>
  );
}
