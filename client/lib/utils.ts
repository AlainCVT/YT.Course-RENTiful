import { toast } from "sonner";

export { cn } from "cn";

export function cleanParams<T extends Record<string, unknown>>(params: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== "any" &&
        value !== "" &&
        (!Array.isArray(value) || value.some((v) => v !== null)),
    ),
  ) as Partial<T>;
}

type ToastMessages =
  { success?: string; error: string } | { success: string; error?: string } | undefined;

export const withToast = async <T>(mutationFn: Promise<T>, messages?: ToastMessages) => {
  const { success, error } = messages ?? {};

  try {
    const result = await mutationFn;
    if (success) toast.success(success);
    return result;
  } catch (_error) {
    if (error) toast.error(error);
    throw _error;
  }
};
