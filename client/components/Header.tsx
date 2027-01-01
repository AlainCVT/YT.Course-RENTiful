"use client";

import { signOut } from "aws-amplify/auth";
import { clsx } from "cn";
import {
  House,
  KeyRound,
  LogOut,
  Menu,
  Moon,
  PanelLeftIcon,
  Plus,
  Search,
  Settings2,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useTheme } from "@/contexts/theme";
import { api, useGetAuthUserQuery } from "@/store/api";
import { useAppDispatch } from "@/store/redux";

import { Logo } from "./Logo";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useSidebar } from "./ui/sidebar";

export const Header = ({ className }: PropsWithClassName) => {
  const { data: authUser, isFetching, isLoading } = useGetAuthUserQuery();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const { toggleSidebar } = useSidebar();
  const { isDark, toggleTheme } = useTheme();

  const isAuthStatusLoading = isLoading || (isFetching && !authUser);

  const isDashboardPage = pathname.startsWith("/managers") || pathname.startsWith("/tenants");

  const handleSignOut = async () => {
    await signOut();
    dispatch(api.util.upsertQueryData("getAuthUser", undefined, null));
    router.replace("/");
  };

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 flex h-12 min-h-12 w-full items-center justify-between gap-4 border-b border-b-slate-300 bg-slate-50 container-px shadow-md dark:border-b-slate-700 dark:bg-slate-800",
        className,
      )}
    >
      <div className="flex items-center gap-4 md:gap-6">
        <Logo variant="link" />
        {isDashboardPage && authUser && (
          <>
            {authUser.userRole === "manager" && (
              <Button
                className="hidden md:inline-flex"
                variant="tinted"
                color="neutral"
                render={<Link href="/managers/new-property" />}
                nativeButton={false}
              >
                <Plus className="size-4" />
                Add new property
              </Button>
            )}
            {authUser.userRole === "tenant" && (
              <Button
                className="hidden md:inline-flex"
                variant="tinted"
                color="neutral"
                render={<Link href="/search" />}
                nativeButton={false}
              >
                <Search className="size-4" />
                Search properties
              </Button>
            )}
          </>
        )}
      </div>
      {!isDashboardPage && (
        <p className="hidden text-sm font-medium text-slate-700 lg:block dark:text-slate-300">
          Discover your perfect rental apartment with our advanced search
        </p>
      )}
      <div className="flex items-center gap-2 md:gap-4">
        {isAuthStatusLoading ? null : authUser ? (
          <DropdownMenu>
            <DropdownMenuTrigger className="group flex items-center gap-2 rounded-sm focus-neutral p-0.5">
              <Avatar>
                <AvatarImage
                  src={"image" in authUser.userInfo ? (authUser.userInfo.image as string) : ""}
                />
                <AvatarFallback className="transition-colors duration-200 group-hover:bg-slate-500/40 group-hover:text-slate-700 dark:group-hover:text-slate-300">
                  {authUser.userRole === "manager" && <House className="size-4" />}
                  {authUser.userRole === "tenant" && <KeyRound className="size-4" />}
                </AvatarFallback>
              </Avatar>
              <p className="hidden text-sm font-semibold text-slate-600 transition-colors duration-200 group-hover:text-slate-900 md:block dark:text-slate-400 dark:group-hover:text-slate-100">
                {authUser.userInfo?.name}
              </p>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-36">
              <DropdownMenuItem
                render={
                  <Link
                    href={
                      authUser.userRole === "manager"
                        ? "/managers/properties"
                        : "/tenants/favorites"
                    }
                  />
                }
              >
                Go to dashboard
              </DropdownMenuItem>
              {authUser.userRole === "manager" && (
                <DropdownMenuItem
                  className="md:hidden"
                  render={<Link href="/managers/new-property" />}
                  nativeButton={false}
                >
                  Add new property
                </DropdownMenuItem>
              )}
              {authUser.userRole === "tenant" && (
                <DropdownMenuItem
                  className="md:hidden"
                  render={<Link href="/search" />}
                  nativeButton={false}
                >
                  Search properties
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                render={
                  <Link
                    href={
                      authUser.userRole === "manager" ? "/managers/settings" : "/tenants/settings"
                    }
                  />
                }
              >
                <Settings2 className="size-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="xs:hidden" onClick={() => toggleTheme()}>
                <Sun className="hidden dark:block" />
                <Moon className="dark:hidden" />
                {isDark ? "Light" : "Dark"} mode
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleSignOut()}>
                <LogOut className="size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            <Button
              className="hidden xs:inline-flex"
              variant="outline"
              color="neutral"
              render={<Link href="/sign-in" />}
              nativeButton={false}
            >
              Sign In
            </Button>
            <Button
              className="hidden xs:inline-flex"
              render={<Link href="/sign-up" />}
              nativeButton={false}
            >
              Sign Up
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    className="xs:hidden"
                    aria-label="Toggle color theme"
                    variant="outline"
                    color="neutral"
                    shape="icon"
                  >
                    <Menu />
                  </Button>
                }
              />
              <DropdownMenuContent className="xs:hidden">
                <DropdownMenuItem render={<Link href="/sign-in" />}>Sign In</DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/sign-up" />}>Sign Up</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="xs:hidden" onClick={() => toggleTheme()}>
                  <Sun className="hidden dark:block" />
                  <Moon className="dark:hidden" />
                  {isDark ? "Light" : "Dark"} mode
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
        <Button
          className="hidden xs:inline-flex"
          aria-label="Toggle color theme"
          variant="outline"
          color="neutral"
          shape="icon"
          onClick={() => toggleTheme()}
        >
          <Sun className="hidden dark:block" />
          <Moon className="dark:hidden" />
        </Button>
        {isDashboardPage && authUser && (
          <Button
            className="md:hidden"
            aria-label="Toggle sidebar"
            variant="outline"
            color="neutral"
            shape="icon"
            onClick={() => toggleSidebar()}
          >
            <PanelLeftIcon />
          </Button>
        )}
      </div>
    </header>
  );
};
