import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-sm border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:scale-[calc(31/32)] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        filled: "",
        tinted: "",
        outline: "",
        plain: "",
        link: "underline-offset-4 hover:underline",
      },
      color: {
        primary:
          "focus-visible:border-primary-400/40 focus-visible:ring-primary-400/20 dark:focus-visible:border-primary-600/40 dark:focus-visible:ring-primary-600/20",
        neutral:
          "focus-visible:border-slate-400/40 focus-visible:ring-slate-400/20 dark:focus-visible:border-slate-600/40 dark:focus-visible:ring-slate-600/20",
        danger:
          "focus-visible:border-rose-400/40 focus-visible:ring-rose-400/20 dark:focus-visible:border-rose-600/40 dark:focus-visible:ring-rose-600/20",
        info: "dark:-visible:border-sky-600/40 focus-visible:border-sky-400/40 focus-visible:ring-sky-400/20 dark:focus-visible:ring-sky-600/20",
        success:
          "focus-visible:border-emerald-400/40 focus-visible:ring-emerald-400/20 dark:focus-visible:border-emerald-600/40 dark:focus-visible:ring-emerald-600/20",
        warning:
          "focus-visible:border-amber-400/40 focus-visible:ring-amber-400/20 dark:focus-visible:border-amber-600/40 dark:focus-visible:ring-amber-600/20",
      },
      size: {
        xs: "h-6 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-8 [&_svg:not([class*='size-'])]:size-4",
        lg: "h-9 [&_svg:not([class*='size-'])]:size-4.5",
        xl: "h-10 [&_svg:not([class*='size-'])]:size-5",
      },
      shape: {
        default: "",
        icon: "aspect-square overflow-hidden",
      },
    },
    defaultVariants: {
      variant: "filled",
      color: "primary",
      size: "md",
      shape: "default",
    },
  },
);

function Button({
  className,
  variant = "filled",
  color = "primary",
  size = "md",
  shape = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, color, size, shape, className }),
        {
          ...(variant === "filled" && {
            "border-primary-300 bg-primary-400 text-primary-50 hover:bg-primary-500 dark:border-primary-600 dark:bg-primary-500 dark:hover:bg-primary-600":
              color === "primary",
            "border-slate-300 bg-slate-400 text-slate-50 hover:bg-slate-500 dark:border-slate-600 dark:bg-slate-500 dark:hover:bg-slate-600":
              color === "neutral",
            "border-rose-300 bg-rose-400 text-rose-50 hover:bg-rose-500 dark:border-rose-600 dark:bg-rose-500 dark:hover:bg-rose-600":
              color === "danger",
            "border-sky-300 bg-sky-400 text-sky-50 hover:bg-sky-500 dark:border-sky-600 dark:bg-sky-500 dark:hover:bg-sky-600":
              color === "info",
            "border-emerald-300 bg-emerald-400 text-emerald-50 hover:bg-emerald-500 dark:border-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-600":
              color === "success",
            "border-amber-300 bg-amber-400 text-amber-50 hover:bg-amber-500 dark:border-amber-600 dark:bg-amber-500 dark:hover:bg-amber-600":
              color === "warning",
          }),
          ...(variant === "tinted" && {
            "bg-primary-400/10 text-primary-700 hover:bg-primary-400/20 dark:bg-primary-500/20 dark:text-primary-500 dark:hover:bg-primary-500/30":
              color === "primary",
            "bg-slate-400/10 text-slate-700 hover:bg-slate-400/20 dark:bg-slate-500/20 dark:text-slate-500 dark:hover:bg-slate-500/30":
              color === "neutral",
            "bg-rose-400/10 text-rose-700 hover:bg-rose-400/20 dark:bg-rose-500/20 dark:text-rose-500 dark:hover:bg-rose-500/30":
              color === "danger",
            "bg-sky-400/10 text-sky-700 hover:bg-sky-400/20 dark:bg-sky-500/20 dark:text-sky-500 dark:hover:bg-sky-500/30":
              color === "info",
            "bg-emerald-400/10 text-emerald-700 hover:bg-emerald-400/20 dark:bg-emerald-500/20 dark:text-emerald-500 dark:hover:bg-emerald-500/30":
              color === "success",
            "bg-amber-400/10 text-amber-700 hover:bg-amber-400/20 dark:bg-amber-500/20 dark:text-amber-500 dark:hover:bg-amber-500/30":
              color === "warning",
          }),
          ...(variant === "outline" && {
            "border-primary-400/20 bg-primary-400/0 text-primary-700 hover:bg-primary-400/10 dark:border-primary-500/40 dark:bg-primary-500/0 dark:text-primary-300 dark:hover:bg-primary-500/20":
              color === "primary",
            "border-slate-400/20 bg-slate-400/0 text-slate-700 hover:bg-slate-400/10 dark:border-slate-500/40 dark:bg-slate-500/0 dark:text-slate-300 dark:hover:bg-slate-500/20":
              color === "neutral",
            "border-rose-400/20 bg-rose-400/0 text-rose-700 hover:bg-rose-400/10 dark:border-rose-500/40 dark:bg-rose-500/0 dark:text-rose-300 dark:hover:bg-rose-500/20":
              color === "danger",
            "border-sky-400/20 bg-sky-400/0 text-sky-700 hover:bg-sky-400/10 dark:border-sky-500/40 dark:bg-sky-500/0 dark:text-sky-300 dark:hover:bg-sky-500/20":
              color === "info",
            "border-emerald-400/20 bg-emerald-400/0 text-emerald-700 hover:bg-emerald-400/10 dark:border-emerald-500/40 dark:bg-emerald-500/0 dark:text-emerald-300 dark:hover:bg-emerald-500/20":
              color === "success",
            "border-amber-400/20 bg-amber-400/0 text-amber-700 hover:bg-amber-400/10 dark:border-amber-500/40 dark:bg-amber-500/0 dark:text-amber-300 dark:hover:bg-amber-500/20":
              color === "warning",
          }),
          ...(variant === "plain" && {
            "bg-primary-400/0 text-primary-700 hover:bg-primary-400/10 dark:bg-primary-500/0 dark:text-primary-300 dark:hover:bg-primary-500/20":
              color === "primary",
            "bg-slate-400/0 text-slate-700 hover:bg-slate-400/10 dark:bg-slate-500/0 dark:text-slate-300 dark:hover:bg-slate-500/20":
              color === "neutral",
            "bg-rose-400/0 text-rose-700 hover:bg-rose-400/10 dark:bg-rose-500/0 dark:text-rose-300 dark:hover:bg-rose-500/20":
              color === "danger",
            "bg-sky-400/0 text-sky-700 hover:bg-sky-400/10 dark:bg-sky-500/0 dark:text-sky-300 dark:hover:bg-sky-500/20":
              color === "info",
            "bg-emerald-400/0 text-emerald-700 hover:bg-emerald-400/10 dark:bg-emerald-500/0 dark:text-emerald-300 dark:hover:bg-emerald-500/20":
              color === "success",
            "bg-amber-400/0 text-amber-700 hover:bg-amber-400/10 dark:bg-amber-500/0 dark:text-amber-300 dark:hover:bg-amber-500/20":
              color === "warning",
          }),
          ...(variant === "link" && {
            "text-primary-700 dark:text-primary-300": color === "primary",
            "text-slate-700 dark:text-slate-300": color === "neutral",
            "text-rose-700 dark:text-rose-300": color === "danger",
            "text-sky-700 dark:text-sky-300": color === "info",
            "text-emerald-700 dark:text-emerald-300": color === "success",
            "text-amber-700 dark:text-amber-300": color === "warning",
          }),
        },
        {
          ...(shape === "default" && {
            "gap-1 px-1.5 text-xs in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5":
              size === "xs",
            "gap-1 px-2 text-xs in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5":
              size === "sm",
            "gap-1.5 px-2.5 text-sm has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2":
              size === "md",
            "gap-2 px-3 text-base has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5":
              size === "lg",
            "gap-2 px-3.5 text-base has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5":
              size === "xl",
          }),
        },
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
