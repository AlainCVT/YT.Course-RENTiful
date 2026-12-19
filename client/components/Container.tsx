import { clsx } from "cn";
import type { ComponentPropsWithoutRef, ElementType, PropsWithChildren } from "react";

type ContainerProps<T extends ElementType = "div"> = ComponentPropsWithoutRef<T> &
  PropsWithChildren<PropsWithClassName & { as?: T }>;

export const Container = <T extends ElementType = "div">({
  as,
  children,
  className,
  ...props
}: ContainerProps<T>) => {
  const Component = as ?? "div";

  return (
    <Component
      className={clsx(className, "container mx-auto px-6 sm:px-8 lg:px-12 xl:px-16")}
      {...props}
    >
      {children}
    </Component>
  );
};
