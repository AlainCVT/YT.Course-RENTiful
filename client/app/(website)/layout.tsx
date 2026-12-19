import type { PropsWithChildren } from "react";

import { Navbar } from "@/components/Navbar";

export default function WebsiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
