import { Footer } from "@/components/Footer";

import { CallToAction } from "./sections/CallToAction";
import { Discover } from "./sections/Discover";
import { Feature } from "./sections/Features";
import { Hero } from "./sections/Hero";

export default function Landing() {
  return (
    <>
      <Hero />
      <div className="py-24">
        <Feature />
        <Discover />
      </div>
      <CallToAction />
      <Footer />
    </>
  );
}
