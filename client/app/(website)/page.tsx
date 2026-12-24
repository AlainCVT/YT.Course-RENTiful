import { CallToAction } from "@/components/sections/CallToAction";
import { Discover } from "@/components/sections/Discover";
import { Feature } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";

export default function Landing() {
  return (
    <>
      <Hero />
      <div className="py-24">
        <Feature />
        <Discover />
      </div>
      <CallToAction />
    </>
  );
}
