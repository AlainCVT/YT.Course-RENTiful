import { CallToAction } from "@/components/sections/CallToAction";
import { Discover } from "@/components/sections/Discover";
import { Feature } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";

export default function Landing() {
  return (
    <>
      <Hero />
      <div className="bg-linear-to-b from-white to-slate-100 py-24 dark:from-slate-800 dark:to-slate-900">
        <Feature />
        <Discover />
      </div>
      <CallToAction />
    </>
  );
}
