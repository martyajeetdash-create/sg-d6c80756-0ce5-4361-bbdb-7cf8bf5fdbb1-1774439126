import { SEO } from "@/components/SEO";
import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { WhyFail } from "@/components/WhyFail";
import { WhatYouLearn } from "@/components/WhatYouLearn";
import { SocialProof } from "@/components/SocialProof";
import { Bonuses } from "@/components/Bonuses";
import { AboutTrainer } from "@/components/AboutTrainer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { StickyCTA } from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <SEO 
        title="VitalShift - Lose 4-6 KG in 30 Days | Free Weight Loss Mastermind"
        description="A live free mastermind designed for busy Indian professionals who want sustainable fat loss without regaining the weight. Science-backed, habit-based framework."
      />
      <main className="bg-white">
        <Hero />
        <PainPoints />
        <WhyFail />
        <WhatYouLearn />
        <SocialProof />
        <Bonuses />
        <AboutTrainer />
        <FAQ />
        <FinalCTA />
        <StickyCTA />
      </main>
    </>
  );
}