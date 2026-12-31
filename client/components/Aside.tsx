import { clsx } from "cn";
import { Building, FileText, Heart, Home, LucideIcon, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "./ui/sidebar";

type MenuLink = {
  icon: LucideIcon;
  label: string;
  href: string;
};

const MENU_LINKS: Record<User["userRole"], MenuLink[]> = {
  manager: [
    { icon: Building, label: "Properties", href: "/managers/properties" },
    { icon: FileText, label: "Applications", href: "/managers/applications" },
    { icon: Settings, label: "Settings", href: "/managers/settings" },
  ],
  tenant: [
    { icon: Heart, label: "Favorites", href: "/tenants/favorites" },
    { icon: FileText, label: "Applications", href: "/tenants/applications" },
    { icon: Home, label: "Residences", href: "/tenants/residences" },
    { icon: Settings, label: "Settings", href: "/tenants/settings" },
  ],
};

interface AsideProps {
  userRole: User["userRole"];
}

export const Aside = ({ userRole }: AsideProps) => {
  const pathname = usePathname();
  const { open } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="mt-12 h-[calc(100svh-3rem)] shadow-lg">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarTrigger className="relative justify-end px-1.5">
            <span
              className={clsx(
                "pointer-events-none absolute left-0 px-2.5 transition-[opacity,translate] duration-200",
                {
                  "md:-translate-x-8 md:opacity-0": !open,
                },
              )}
            >
              {userRole === "manager" ? "Manager View" : "Renter View"}
            </span>
          </SidebarTrigger>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav>
          <SidebarMenu className="gap-2 p-2">
            {MENU_LINKS[userRole].map((link) => (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  render={<Link href={link.href} scroll={false} />}
                  tooltip={link.label}
                >
                  <link.icon />
                  <span
                    className={clsx("transition-transform duration-200", {
                      "md:opacity-0": !open,
                    })}
                  >
                    {link.label}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
};
