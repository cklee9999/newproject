import { LandingHeader } from "@/components/sections/landing-header";
import { TrainingHero } from "@/components/sections/training-hero";
import { TrainingAbout } from "@/components/sections/training-about";
import { TrainingServices } from "@/components/sections/training-services";
import { TrainingContact } from "@/components/sections/training-contact";
import { LandingFooter } from "@/components/sections/landing-footer";

export default function TrainingLandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background-default">
      <LandingHeader />
      <main className="flex-1">
        <TrainingHero />
        <TrainingAbout />
        <TrainingServices />
        <TrainingContact />
      </main>
      <LandingFooter />
    </div>
  );
}
