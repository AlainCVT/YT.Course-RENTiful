import { AuthUser } from "aws-amplify/auth";
import type { ClassValue } from "cn";
import { MotionProps as OriginalMotionProps } from "framer-motion";

import { Manager, Tenant } from "./schema";

declare module "framer-motion" {
  interface MotionProps extends OriginalMotionProps {
    className?: string;
  }
}

declare global {
  type PropsWithClassName<P = unknown> = P & { className?: ClassValue };

  interface User {
    cognitoInfo: AuthUser;
    userInfo: Tenant | Manager;
    userRole: "manager" | "tenant";
  }
}

export {};
