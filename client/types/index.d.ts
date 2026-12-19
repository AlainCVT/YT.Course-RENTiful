import type { ClassValue } from "cn";
import { MotionProps as OriginalMotionProps } from "framer-motion";

declare module "framer-motion" {
  interface MotionProps extends OriginalMotionProps {
    className?: string;
  }
}

declare global {
  type PropsWithClassName<P = unknown> = P & { className?: ClassValue };
}

export {};
