"use client";

import type { PropsWithChildren } from "react";

import StoreProvider from "@/store/redux";

const Providers = ({ children }: PropsWithChildren) => {
  return <StoreProvider>{children}</StoreProvider>;
};

export default Providers;
