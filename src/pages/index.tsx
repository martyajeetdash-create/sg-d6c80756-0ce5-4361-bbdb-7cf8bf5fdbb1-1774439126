import { SEO } from "@/components/SEO";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Hero } from "@/components/Hero";
import { CoachNote } from "@/components/CoachNote";
import { PainPoints } from "@/components/PainPoints";
import { WhyFail } from "@/components/WhyFail";
import { WhatYouLearn } from "@/components/WhatYouLearn";
import { SocialProof } from "@/components/SocialProof";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { Bonuses } from "@/components/Bonuses";
import { AboutTrainer } from "@/components/AboutTrainer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { StickyCTA } from "@/components/StickyCTA";

export default function Home() {
  return (
    <>
      <SEO />
      <main className="min-h-screen">
        <CountdownTimer />
        <Hero />
        <CoachNote />
        <PainPoints />
        <WhyFail />
        <WhatYouLearn />
        <SocialProof />
        <VideoTestimonials />
        <Bonuses />
        <AboutTrainer />
        <FAQ />
        <FinalCTA />
        <StickyCTA />
      </main>
    </>
  );
}