import { clsx } from "cn";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { Logo } from "./Logo";

export const Navbar = ({ className }: PropsWithClassName) => {
  return (
    <nav
      className={clsx(
        "dark sticky top-0 z-100 flex h-12 min-h-12 w-full items-center justify-between gap-4 border-b border-b-slate-700 bg-slate-900 px-8 shadow-xl",
        className,
      )}
    >
      <div className="flex items-center gap-4 md:gap-6">
        <Button
          variant={null}
          className="group text-primary-50 transition-colors hover:text-primary-400"
          render={<Link href="/" scroll={false} />}
          nativeButton={false}
        >
          <Logo />
          <div className="text-xl font-bold uppercase">
            RENT
            <span className="font-light text-primary-400 transition-colors group-hover:text-primary-600">
              IFUL
            </span>
          </div>
        </Button>
      </div>
      <p className="hidden text-sm lg:block">
        Discover your perfect rental apartment with our advanced search
      </p>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          color="neutral"
          render={<Link href="/sign-in" />}
          nativeButton={false}
        >
          Sign In
        </Button>
        <Button render={<Link href="/sign-up" />} nativeButton={false}>
          Sign Up
        </Button>
      </div>
    </nav>
  );
};
