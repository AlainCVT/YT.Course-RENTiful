import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-sm border border-slate-300 bg-slate-50/80 px-2.5 py-1 text-base text-slate-900 backdrop-blur-xs transition-colors outline-none md:text-sm dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100",
        "file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-slate-600 dark:file:text-slate-400",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-slate-200/80 disabled:opacity-50 dark:disabled:bg-slate-800/80",
        "focus-visible:border-slate-400 focus-visible:ring-3 focus-visible:ring-slate-400/50 dark:focus-visible:border-slate-600 dark:focus-visible:ring-slate-600/50",
        "placeholder:text-slate-600 dark:placeholder:text-slate-400",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
