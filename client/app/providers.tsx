"use client";

import { Amplify } from "aws-amplify";
import type { PropsWithChildren } from "react";

import { ThemeProvider } from "@/contexts/theme";
import StoreProvider from "@/store/redux";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID!,
      userPoolClientId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_CLIENT_ID!,
    },
  },
});

const Providers = ({ children }: PropsWithChildren) => {
  return (
    <StoreProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </StoreProvider>
  );
};

export default Providers;
