import { clsx } from "cn";
import Link from "next/link";
import { cloneElement, type ReactElement } from "react";

import { Button } from "./ui/button";

type LogoProps = PropsWithClassName<{
  variant?: "link" | "static";
  render?: ReactElement<PropsWithClassName>;
}>;

export const Logo = ({ className, variant = "static", render }: LogoProps) => {
  const content = (
    <>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M46.8 14.5V2C38.8 2 31 4.69999 25.4 9.39999L23.9 10.6L22.4 9.39999C16.7 4.69999 9 2 1 2V14.5C1 17.9 2.20001 21.1 4.20001 23.8C2.20001 26.5 1 29.7 1 33.1V45.6C9 45.6 16.8 42.9 22.4 38.2L23.9 37C20 34.7 17.6 30.6 17.6 26V21.6C17.6 17.1 20 12.9 23.9 10.6C27.8 12.9 30.2 17.1 30.2 21.6V26C30.2 30.5 27.8 34.7 23.9 37L25.4 38.2C31.1 42.9 38.8 45.6 46.8 45.6V33.1C46.8 29.7 45.6 26.5 43.6 23.8C45.6 21.1 46.8 17.9 46.8 14.5Z" />
      </svg>
      <div className="text-xl font-bold uppercase">
        RENT
        <span
          className={clsx("font-light text-primary-600 dark:text-primary-400", {
            "transition-colors group-hover:text-primary-400 dark:group-hover:text-primary-600":
              variant === "link",
          })}
        >
          IFUL
        </span>
      </div>
    </>
  );

  const staticClassName = clsx(
    "inline-flex items-center gap-1.5 text-primary-900 dark:text-primary-100 [&>svg]:size-4",
    className,
  );

  if (variant === "link") {
    return (
      <Button
        className={clsx(
          "group px-1! transition-colors hover:text-primary-600 dark:hover:text-primary-400",
          staticClassName,
        )}
        variant={null}
        render={<Link href="/" scroll={false} />}
        nativeButton={false}
      >
        {content}
      </Button>
    );
  }

  return render ? (
    cloneElement(render, { className: clsx(staticClassName, render.props.className) }, content)
  ) : (
    <div className={staticClassName}>{content}</div>
  );
};
