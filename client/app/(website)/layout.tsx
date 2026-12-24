import type { PropsWithChildren } from "react";

import { Footer } from "@/components/Footer";

export default function WebsiteLayout({ children }: PropsWithChildren) {
  return (
    <>
      <main className="grow">{children}</main>
      <Footer />
    </>
  );
}
