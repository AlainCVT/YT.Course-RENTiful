import { Discover } from "@/components/sections/home/Discover";
import { Feature } from "@/components/sections/home/Features";
import { Hero } from "@/components/sections/home/Hero";
import { RentalSearchCTA } from "@/components/sections/home/RentalSearchCTA";

export default function Landing() {
  return (
    <>
      <Hero />
      <div className="bg-linear-to-b from-white to-slate-100 py-24 dark:from-slate-800 dark:to-slate-900">
        <Feature />
        <Discover />
      </div>
      <RentalSearchCTA />
    </>
  );
}
