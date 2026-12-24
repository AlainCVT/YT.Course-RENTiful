"use client";

import {
  Authenticator,
  AuthenticatorProps,
  Heading,
  Radio,
  RadioGroupField,
  useAuthenticator,
  View,
} from "@aws-amplify/ui-react";
import { Amplify } from "aws-amplify";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ComponentProps, PropsWithChildren, useEffect } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID!,
      userPoolClientId: process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_CLIENT_ID!,
    },
  },
});

const components: NonNullable<ComponentProps<typeof Authenticator>["components"]> = {
  Header() {
    return (
      <View>
        <Heading
          level={3}
          className="flex items-center gap-1.5 text-primary-950 dark:text-primary-50"
        >
          <Logo className="size-4" />
          <div className="text-xl font-bold uppercase">
            RENT
            <span className="font-light text-primary-600 dark:text-primary-400">IFUL</span>
          </div>
        </Heading>
      </View>
    );
  },
  SignIn: {
    Header() {
      return <View className="text-slate-700 dark:text-slate-300">Connect to access</View>;
    },
    Footer() {
      return (
        <View className="mt-2 text-center">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Don&apos;t have an account?
          </span>{" "}
          <Button
            variant="link"
            role="button"
            render={<Link href="/sign-up" />}
            nativeButton={false}
          >
            Sign up
          </Button>
        </View>
      );
    },
  },
  SignUp: {
    Header() {
      return <View className="text-slate-700 dark:text-slate-300">Create an account</View>;
    },
    FormFields() {
      const { validationErrors } = useAuthenticator();
      return (
        <>
          <Authenticator.SignUp.FormFields />
          <RadioGroupField
            legend="Role"
            name="custom:role"
            errorMessage={validationErrors?.["custom:role"]}
            hasError={!!validationErrors?.["custom:role"]}
            isRequired
          >
            <Radio value="tenant">Tenant</Radio>
            <Radio value="manager">Manager</Radio>
          </RadioGroupField>
        </>
      );
    },
    Footer() {
      return (
        <View className="mt-2 text-center">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Already have an account?
          </span>{" "}
          <Button
            variant="link"
            role="button"
            render={<Link href="/sign-in" />}
            nativeButton={false}
          >
            Sign in
          </Button>
        </View>
      );
    },
  },
};

const formFields: AuthenticatorProps["formFields"] = {
  signIn: {
    username: {
      placeholder: "Enter your email",
      label: "Email",
      isRequired: true,
    },
    password: {
      placeholder: "Enter your password",
      label: "Password",
      isRequired: true,
    },
  },
  signUp: {
    username: {
      order: 1,
      placeholder: "Choose a username",
      label: "Username",
      isRequired: true,
    },
    email: {
      order: 2,
      placeholder: "Enter your email address",
      label: "Email",
      isRequired: true,
    },
    password: {
      order: 3,
      placeholder: "Create a password",
      label: "Password",
      isRequired: true,
    },
    confirm_password: {
      order: 4,
      placeholder: "Confirm your password",
      label: "Confirm Password",
      isRequired: true,
    },
  },
};

export default function Auth({ children }: PropsWithChildren) {
  const { user } = useAuthenticator((context) => [context.user]);

  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = pathname.match(/^\/(sign-in|sign-up)$/);
  const isDashboardPage = pathname.startsWith("/managers") || pathname.startsWith("/tenants");

  // Redirect authenticated users away from auth pages
  useEffect(() => {
    if (user && isAuthPage) {
      router.push("/");
    }
  }, [user, isAuthPage, router]);

  // Allow access to public pages without authentication
  if (!isAuthPage && !isDashboardPage) {
    return <>{children}</>;
  }

  return (
    <div className="grid h-full">
      <Authenticator
        key={pathname}
        initialState={pathname.includes("sign-up") ? "signUp" : "signIn"}
        components={components}
        formFields={formFields}
      >
        {() => <>{children}</>}
      </Authenticator>
    </div>
  );
}
