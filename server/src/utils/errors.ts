import type { Method } from "axios";

const METHOD_VERBS = {
  POST: "adding",
  GET: "getting",
  PUT: "updating",
  DELETE: "removing",
} as const satisfies Partial<Record<Method, string>>;

export const getErrorMessage = (
  method: keyof typeof METHOD_VERBS,
  subject: string,
  error?: unknown,
): { message: string } => {
  if (typeof error === "string") {
    return {
      message: `Error ${METHOD_VERBS[method]} ${subject}: ${error}`,
    };
  }

  if (error instanceof Error) {
    return {
      message: `Error ${METHOD_VERBS[method]} ${subject}: ${error.message}`,
    };
  }

  return {
    message: `Error ${METHOD_VERBS[method]} ${subject}: something wrong happened`,
  };
};
