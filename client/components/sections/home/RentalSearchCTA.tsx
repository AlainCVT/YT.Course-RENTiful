"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import { useGetAuthUserQuery } from "@/store/api";

const MotionContainer = motion.create(Container);

export const RentalSearchCTA = () => {
  const { data: authUser } = useGetAuthUserQuery();

  return (
    <div className="dark relative border-t border-t-slate-300 py-12 dark:border-t-slate-700">
      <Image
        src="/landing-call-to-action.jpg"
        alt="RENTiful rental platform - search section"
        className="object-cover object-center select-none"
        fill
        sizes="100vw"
        draggable="false"
        preload
      />
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
      <MotionContainer
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative flex flex-col items-center justify-center gap-4 lg:flex-row lg:gap-24"
      >
        <h2 className="text-center text-2xl font-bold text-white lg:text-right">
          Find Your Dream Rental Property
        </h2>
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-slate-100 lg:text-left">
            Discover a wide range of rental properties in your desired location.
          </p>
          <div className="flex justify-center gap-2 lg:justify-start">
            <Button
              variant="filled"
              size="lg"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Search
            </Button>
            {authUser ? (
              <Button
                variant="outline"
                color="neutral"
                size="lg"
                render={
                  <Link
                    href={
                      authUser.userRole === "manager"
                        ? "/managers/properties"
                        : "/tenants/favorites"
                    }
                  />
                }
                nativeButton={false}
              >
                Dashboard
              </Button>
            ) : (
              <Button
                variant="outline"
                color="neutral"
                size="lg"
                render={<Link href="/sign-up" />}
                nativeButton={false}
              >
                Sign up
              </Button>
            )}
          </div>
        </motion.div>
      </MotionContainer>
    </div>
  );
};
