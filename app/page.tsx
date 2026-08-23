import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Mission } from "@/components/sections/mission";
import { Programs } from "@/components/sections/programs";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Impact } from "@/components/sections/impact";
import { Voices } from "@/components/sections/voices";
import { Portal } from "@/components/sections/portal";
import { Involved } from "@/components/sections/involved";
import { Partners } from "@/components/sections/partners";
import { ClosingCta } from "@/components/sections/closing-cta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Mission />
        <Programs />
        <HowItWorks />
        <Impact />
        <Voices />
        <Portal />
        <Involved />
        <Partners />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
