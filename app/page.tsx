import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Overlay } from "@/components/Overlay";
import { AboutMe } from "@/components/AboutMe";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Gallery } from "@/components/Gallery";
import { LetsConnect } from "@/components/LetsConnect";
import { GetInTouch } from "@/components/GetInTouch";
export default function Home() {
  return (
    <main className="relative min-h-screen w-full">
      {/* 500vh container for the scrolling section */}
      <div className="relative h-[500vh] w-full">
        {/* The sticky canvas rendering the image sequence using dynamic viewport height */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <ScrollyCanvas />
          <Overlay />
        </div>
      </div>

      {/* Content sections after the 500vh scroll finishes */}
      <AboutMe />
      <Experience />
      <Skills />
      <Projects />
      <Gallery />
      <LetsConnect />
      <GetInTouch />
    </main>
  );
}
