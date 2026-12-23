import type { PropsWithChildren } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function WebsiteLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
