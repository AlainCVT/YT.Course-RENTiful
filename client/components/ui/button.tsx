import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva("group/button button", {
  variants: {
    variant: {
      filled: "",
      tinted: "",
      outline: "",
      plain: "",
      link: "underline-offset-4 hover:underline",
    },
    color: {
      primary: "focus-primary",
      neutral: "focus-neutral",
      danger: "focus-danger",
      info: "focus-info",
      success: "focus-success",
      warning: "focus-warning",
    },
    size: {
      xs: "[&_svg:not([class*='size-'])]:size-3",
      sm: "[&_svg:not([class*='size-'])]:size-3.5",
      md: "[&_svg:not([class*='size-'])]:size-4",
      lg: "[&_svg:not([class*='size-'])]:size-4.5",
      xl: "[&_svg:not([class*='size-'])]:size-5",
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
});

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
            "button-filled-primary": color === "primary",
            "button-filled-neutral": color === "neutral",
            "button-filled-danger": color === "danger",
            "button-filled-info": color === "info",
            "button-filled-success": color === "success",
            "button-filled-warning": color === "warning",
          }),
          ...(variant === "tinted" && {
            "button-tinted-primary": color === "primary",
            "button-tinted-neutral": color === "neutral",
            "button-tinted-danger": color === "danger",
            "button-tinted-info": color === "info",
            "button-tinted-success": color === "success",
            "button-tinted-warning": color === "warning",
          }),
          ...(variant === "outline" && {
            "button-outline-primary": color === "primary",
            "button-outline-neutral": color === "neutral",
            "button-outline-danger": color === "danger",
            "button-outline-info": color === "info",
            "button-outline-success": color === "success",
            "button-outline-warning": color === "warning",
          }),
          ...(variant === "plain" && {
            "button-plain-primary": color === "primary",
            "button-plain-neutral": color === "neutral",
            "button-plain-danger": color === "danger",
            "button-plain-info": color === "info",
            "button-plain-success": color === "success",
            "button-plain-warning": color === "warning",
          }),
          ...(variant === "link" && {
            "button-link-primary": color === "primary",
            "button-link-neutral": color === "neutral",
            "button-link-danger": color === "danger",
            "button-link-info": color === "info",
            "button-link-success": color === "success",
            "button-link-warning": color === "warning",
          }),
        },
        {
          ...(shape === "default" && {
            "gap-1 text-xs in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5":
              size === "xs" || size === "sm",
            "gap-1.5 text-sm has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2":
              size === "md",
            "gap-2 text-base has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5":
              size === "lg" || size === "xl",
            ...(variant !== "link"
              ? {
                  "px-1.5": size === "xs",
                  "px-2": size === "sm",
                  "px-2.5": size === "md",
                  "px-3": size === "lg",
                  "px-3.5": size === "xl",
                }
              : {
                  "px-0.5": size === "xs" || size === "sm",
                  "px-1": size === "md",
                  "px-1.5": size === "lg" || size === "xl",
                }),
          }),
          ...(variant !== "link" && {
            "h-6": size === "xs",
            "h-7": size === "sm",
            "h-8": size === "md",
            "h-9": size === "lg",
            "h-10": size === "xl",
          }),
        },
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
