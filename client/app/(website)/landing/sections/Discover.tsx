"use client";

import { motion } from "framer-motion";
import { CalendarCheck2, HeartHandshake, LucideIcon, Wand2 } from "lucide-react";

import { Container } from "@/components/Container";

const MotionContainer = motion.create(Container);

type DiscoverCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const CARDS: DiscoverCardProps[] = [
  {
    icon: Wand2,
    title: "Search for Properties",
    description:
      "Browse through our extensive collection of rental properties in your desired location.",
  },
  {
    icon: CalendarCheck2,
    title: "Book Your Rental",
    description:
      "Once you've found the perfect rental property, easily book it online with just a few clicks.",
  },
  {
    icon: HeartHandshake,
    title: "Enjoy your New Home",
    description: "Move into your new rental property and start enjoying your dream home.",
  },
];

export const Discover = () => {
  return (
    <MotionContainer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.8,
            ease: "easeInOut",
            staggerChildren: 0.2,
          },
        },
      }}
      className="flex flex-col gap-12 py-24"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          },
        }}
        className="mx-auto flex max-w-3xl flex-col gap-4 text-center xl:max-w-2xl"
      >
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold lg:text-3xl">Discover</h2>
          <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">
            Find your Dream Rental Property Today!
          </span>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Searching for your dream rental property has never been easier. With our user-friendly
          search feature, you can quickly find the perfect home that meets all your needs. Start
          your search today and discover your dream rental property!
        </p>
      </motion.div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12 xl:gap-16">
        {CARDS.map((card, index) => (
          <DiscoverCard key={`card-${index}`} {...card} />
        ))}
      </div>
    </MotionContainer>
  );
};

const DiscoverCard = ({ icon: Icon, title, description }: DiscoverCardProps) => (
  /**
   * UI exception: no symmetrical color dark mode
   * Light: border-color-600/10 bg-color-600/5 • Dark: border-color-400/20 bg-color-400/10
   */
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeInOut" },
      },
    }}
    className="flex flex-col gap-4 rounded-sm border border-primary-600/10 bg-primary-600/5 px-4 py-8 text-center dark:border-primary-400/20 dark:bg-primary-400/10"
  >
    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-600/80 dark:bg-primary-400/80">
      <Icon className="size-6 text-primary-50 dark:text-primary-950" />
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-xl font-medium text-primary-600 dark:text-primary-400">{title}</h3>
      <p className="text-base text-primary-600/80 dark:text-primary-400/80">{description}</p>
    </div>
  </motion.div>
);
