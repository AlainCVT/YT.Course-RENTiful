"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";

const MotionButtonGroup = motion.create(ButtonGroup);

export const Hero = () => {
  return (
    <div className="dark relative flex h-[calc(100svh-3rem)] items-center justify-center border-b border-t-slate-300 dark:border-t-slate-700">
      <Image
        src="/landing-splash.jpg"
        alt="RENTiful rental platform - hero section"
        className="object-cover object-center select-none"
        fill
        sizes="100vw"
        draggable="false"
        preload
      />
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
      <div className="absolute flex max-w-4xl flex-col gap-8 px-6 text-center sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Start your journey to finding the perfect place to call home
          </h1>
          <p className="text-lg text-slate-100 lg:text-xl">
            Explore our wide range of rental properties tailored to fit your lifestyle and needs!
          </p>
        </motion.div>
        <MotionButtonGroup
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
          className="flex w-full items-center"
        >
          <Input
            type="text"
            placeholder="Search by city, neighborhood or address"
            className="light h-10"
          />
          <Button size="xl" className="origin-left">
            Search
          </Button>
        </MotionButtonGroup>
      </div>
    </div>
  );
};
