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
import { usePathname, useRouter } from "next/navigation";
import { ComponentProps, type PropsWithChildren, useEffect } from "react";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { api } from "@/store/api";
import { useAppDispatch } from "@/store/redux";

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
      const router = useRouter();

      return (
        <View className="mt-2 text-center">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Don&apos;t have an account?
          </span>{" "}
          <Button variant="link" role="button" onClick={() => router.push("/sign-up")}>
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
      const router = useRouter();

      return (
        <View className="mt-2 text-center">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Already have an account?
          </span>{" "}
          <Button variant="link" role="button" onClick={() => router.push("/sign-in")}>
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

function AuthenticatedRedirect({ children }: PropsWithChildren) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAuthenticator((context) => [context.user]);

  useEffect(() => {
    if (user) {
      dispatch(
        api.endpoints.getAuthUser.initiate(undefined, {
          forceRefetch: true,
        }),
      );
      router.replace("/");
    }
  }, [dispatch, router, user]);

  return user ? null : <>{children}</>;
}

export default function AuthLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <main className="flex grow items-center pb-12">
      <Authenticator
        key={pathname}
        initialState={pathname === "/sign-up" ? "signUp" : "signIn"}
        components={components}
        formFields={formFields}
      >
        {() => <AuthenticatedRedirect>{children}</AuthenticatedRedirect>}
      </Authenticator>
    </main>
  );
}
