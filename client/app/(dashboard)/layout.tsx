"use client";

import { usePathname, useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";

import { Aside } from "@/components/Aside";
import { useGetAuthUserQuery } from "@/store/api";

export default function DashboardLayout({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: authUser, isLoading } = useGetAuthUserQuery();

  useEffect(() => {
    if (!isLoading && !authUser) {
      router.replace("/sign-in");
    }
  }, [authUser, isLoading, router]);

  useEffect(() => {
    if (authUser?.userRole === "manager" && pathname.startsWith("/tenants")) {
      router.replace("/managers/properties", { scroll: false });
    }
    if (authUser?.userRole === "tenant" && pathname.startsWith("/managers")) {
      router.replace("/tenants/favorites", { scroll: false });
    }
  }, [authUser, pathname, router]);

  return (
    <div className="flex">
      {!isLoading && authUser && <Aside userRole={authUser.userRole} />}
      <main className="grow container-px py-8">{children}</main>
    </div>
  );
}
