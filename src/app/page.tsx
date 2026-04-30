import Hero from "@/components/sections/Hero";
import Vision from "@/components/sections/Vision";
import Experience from "@/components/sections/Experience";
import SoldOutGallery from "@/components/sections/SoldOutGallery";
import Tickets from "@/components/sections/Tickets";
import CollaborationPackages from "@/components/sections/CollaborationPackages";
import Collaborators from "@/components/sections/Collaborators";
import NextGathering from "@/components/sections/NextGathering";
import Community from "@/components/sections/Community";

import EntranceAnimation from "@/components/layout/EntranceAnimation";

export default function Home() {
  return (
    <EntranceAnimation>
      <div className="flex flex-col w-full">
        <Hero />
        <Vision />
        <Experience />
        <SoldOutGallery />
        <Tickets />
        <CollaborationPackages />
        <Collaborators />
        <NextGathering />
        <Community />

        <footer className="py-12 px-6 flex flex-col items-center justify-center border-t border-accent/10">
          <p className="text-2xl font-bold tracking-tighter text-foreground mb-2">VYBE + YOU</p>
          <p className="text-[11px] font-black tracking-[0.4em] text-accent uppercase mb-6 text-center">POWERED BY : THE WORLD&apos;S GREATEST COIN + ELEV8 INCORPORATION</p>
          <p className="text-[9px] font-bold tracking-[0.3em] text-foreground/40 uppercase">© 2026 VYBE + YOU. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </EntranceAnimation>
  );
}
