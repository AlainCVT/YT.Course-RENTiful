"use client";

import { Authenticator } from "@aws-amplify/ui-react";
import type { PropsWithChildren } from "react";

import { ThemeProvider } from "@/contexts/theme";
import StoreProvider from "@/store/redux";

import Auth from "./(auth)/auth.provider";

const Providers = ({ children }: PropsWithChildren) => {
  return (
    <StoreProvider>
      <Authenticator.Provider>
        <Auth>
          <ThemeProvider>{children}</ThemeProvider>
        </Auth>
      </Authenticator.Provider>
    </StoreProvider>
  );
};

export default Providers;
