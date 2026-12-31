"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";

const MotionContainer = motion.create(Container);

type FeatureCardProps = {
  src: string;
  title: string;
  description: string;
  label: string;
  href: string;
};

const CARDS: FeatureCardProps[] = [
  {
    src: "/landing-search-1.png",
    title: "Trustworthy and Verified Listings",
    description: "Discover the best rental options with user reviews and ratings.",
    label: "Explore",
    href: "/explore",
  },
  {
    src: "/landing-search-2.png",
    title: "Browse Rental Listings with Ease",
    description:
      "Get access to user reviews and ratings for a better understanding of rental options.",
    label: "Search",
    href: "/search",
  },
  {
    src: "/landing-search-3.png",
    title: "Simplify Your Rental Search with Advanced",
    description:
      "Find trustworthy and verified rental listings to ensure a hassle-free experience.",
    label: "Discover",
    href: "/discover",
  },
];

export const Feature = () => {
  return (
    <MotionContainer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: "easeInOut",
            staggerChildren: 0.2,
          },
        },
      }}
      className="flex flex-col gap-12 py-24"
    >
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          },
        }}
        className="mx-auto max-w-xl text-center text-2xl font-bold lg:text-3xl xl:max-w-2xl"
      >
        Quickly find the home you want using our effective search filters!
      </motion.h2>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12 xl:gap-16">
        {CARDS.map((card, index) => (
          <FeatureCard key={`card-${index}`} {...card} />
        ))}
      </div>
    </MotionContainer>
  );
};

const FeatureCard = ({ src, title, description, label, href }: FeatureCardProps) => (
  <motion.div
    className="flex flex-col gap-4 text-center"
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeInOut" },
      },
    }}
  >
    <Image src={src} width={512} height={512} className="mx-auto h-auto w-64" alt={title} />
    <div className="flex grow flex-col gap-1">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400">{description}</p>
    </div>
    <Button
      className="mx-auto"
      variant="outline"
      color="neutral"
      size="lg"
      render={<Link href={href} />}
      nativeButton={false}
    >
      {label}
    </Button>
  </motion.div>
);
