import { Hero } from "@/components/home/Hero";
import { Sectors } from "@/components/home/Sectors";
import { ServiceGrid } from "@/components/home/ServiceGrid";
import { WhyUs } from "@/components/home/WhyUs";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { WorkShowcase } from "@/components/home/WorkShowcase";
import { MachinePark } from "@/components/home/MachinePark";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBand } from "@/components/home/CtaBand";
import { generalFaq } from "@/lib/content";
import { faqJsonLd, jsonLdProps } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Sectors />
      <ServiceGrid />
      <WhyUs />
      <ProcessSteps />
      <WorkShowcase />
      <MachinePark />
      <FaqSection />
      <CtaBand />

      <script {...jsonLdProps(faqJsonLd(generalFaq))} />
    </>
  );
}
