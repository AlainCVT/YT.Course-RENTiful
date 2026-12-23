import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";

const ENDPOINTS = {
  manager: {
    add: "/managers",
    get: (id) => `/managers/${id}` as const,
  },
  tenant: {
    add: "/tenants",
    get: (id) => `/tenants/${id}` as const,
  },
} as const satisfies Record<
  User["userRole"],
  Record<"add" | "get", string | ((params: string) => string)>
>;

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
    prepareHeaders: async (headers) => {
      const session = await fetchAuthSession();
      const idToken = session.tokens?.idToken;
      if (idToken) {
        headers.set("Authorization", `Bearer ${idToken}`);
      }
      return headers;
    },
  }),
  reducerPath: "api",
  tagTypes: [],
  endpoints: (build) => ({
    getAuthUser: build.query<User, void>({
      queryFn: async (_, __, ___, fetchWithBQ) => {
        try {
          const session = await fetchAuthSession();
          const idToken = session.tokens?.idToken;
          const user = await getCurrentUser();
          const userRole = idToken?.payload["custom:role"] as User["userRole"];

          // Get user
          let currentUser = await fetchWithBQ(ENDPOINTS[userRole].get(user.userId));

          // Create new user if user doesn't exist
          if (currentUser.error?.status === 404) {
            currentUser = await fetchWithBQ({
              url: ENDPOINTS[userRole].add,
              method: "POST",
              body: {
                cognitoId: user.userId,
                name: user.username,
                email: idToken?.payload?.email || "",
                phoneNumber: "",
              },
            });
          }

          return {
            data: {
              cognitoInfo: { ...user },
              userInfo: currentUser.data as User["userInfo"],
              userRole,
            },
          };
        } catch (error) {
          throw new Error(error instanceof Error ? error.message : "Could not fetch user data");
        }
      },
    }),
  }),
});

export const { useGetAuthUserQuery } = api;
