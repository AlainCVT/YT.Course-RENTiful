"use client";

import { usePathname, useRouter } from "next/navigation";
import { type PropsWithChildren, useEffect } from "react";

import { Footer } from "@/components/Footer";
import { useGetAuthUserQuery } from "@/store/api";

export default function WebsiteLayout({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: authUser } = useGetAuthUserQuery();

  useEffect(() => {
    if (authUser?.userRole === "manager" && pathname.startsWith("/search")) {
      router.replace("/managers/properties", { scroll: false });
    }
  }, [authUser, pathname, router]);

  return (
    <>
      <main className="grow">{children}</main>
      <Footer />
    </>
  );
}
