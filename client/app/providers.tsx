"use client";

import { Authenticator } from "@aws-amplify/ui-react";
import type { PropsWithChildren } from "react";

import StoreProvider from "@/store/redux";

import Auth from "./(auth)/auth.provider";

const Providers = ({ children }: PropsWithChildren) => {
  return (
    <StoreProvider>
      <Authenticator.Provider>
        <Auth>{children}</Auth>
      </Authenticator.Provider>
    </StoreProvider>
  );
};

export default Providers;
