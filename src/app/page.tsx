import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { StatGap } from "@/components/sections/StatGap";
import { Product } from "@/components/sections/Product";
import { Capabilities } from "@/components/sections/Capabilities";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Completion } from "@/components/sections/Completion";
import { Pricing } from "@/components/sections/Pricing";
import { Cohort } from "@/components/sections/Cohort";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatGap />
        <Product />
        <Capabilities />
        <HowItWorks />
        <Completion />
        <Pricing />
        <Cohort />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
