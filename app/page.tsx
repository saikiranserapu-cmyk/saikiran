import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Overlay } from "@/components/Overlay";
import { AboutMe } from "@/components/AboutMe";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Gallery } from "@/components/Gallery";
import { LetsConnect } from "@/components/LetsConnect";
import { GetInTouch } from "@/components/GetInTouch";
import { FadeIn3D } from "@/components/FadeIn3D";
export default function Home() {
  return (
    <main className="relative min-h-screen w-full">
      {/* 500vh container for the scrolling section */}
      <div className="relative h-[500vh] w-full">
        {/* The sticky canvas rendering the image sequence using standard viewport height */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollyCanvas />
          <Overlay />
        </div>
      </div>

      {/* Content sections after the 500vh scroll finishes */}
      <div className="flex flex-col overflow-hidden pb-12">
        <FadeIn3D><AboutMe /></FadeIn3D>
        <FadeIn3D delay={0.1}><Experience /></FadeIn3D>
        <FadeIn3D delay={0.1}><Skills /></FadeIn3D>
        <FadeIn3D delay={0.1}><Projects /></FadeIn3D>
        <FadeIn3D delay={0.1}><Gallery /></FadeIn3D>
        <FadeIn3D delay={0.1}><LetsConnect /></FadeIn3D>
        <FadeIn3D delay={0.1}><GetInTouch /></FadeIn3D>
      </div>
    </main>
  );
}
