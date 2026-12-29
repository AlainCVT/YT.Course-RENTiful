import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { fetchAuthSession, getCurrentUser } from "aws-amplify/auth";

import { withToast } from "@/lib/utils";
import { Manager, Tenant } from "@/types/schema";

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
  tagTypes: ["Managers", "Tenants"],
  endpoints: (build) => ({
    getAuthUser: build.query<User | null, void>({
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
        } catch {
          return { data: null };
        }
      },
    }),

    updateTenantSettings: build.mutation<Tenant, { cognitoId: string } & Partial<Tenant>>({
      query: ({ cognitoId, ...updatedTenant }) => ({
        url: `/tenants/${cognitoId}`,
        method: "PUT",
        body: updatedTenant,
      }),
      invalidatesTags: (result) => [{ type: "Tenants", id: result?.id }],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const updateAuthUser = queryFulfilled.then(({ data }) => {
          dispatch(
            api.util.updateQueryData("getAuthUser", undefined, (draft) => {
              if (draft) {
                draft.userInfo = data;
              }
            }),
          );
          return { data };
        });
        await withToast(updateAuthUser, {
          success: "Settings updated successfully!",
          error: "Failed to update settings.",
        });
      },
    }),

    updateManagerSettings: build.mutation<Manager, { cognitoId: string } & Partial<Manager>>({
      query: ({ cognitoId, ...updatedManager }) => ({
        url: `/managers/${cognitoId}`,
        method: "PUT",
        body: updatedManager,
      }),
      invalidatesTags: (result) => [{ type: "Managers", id: result?.id }],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        const updateAuthUser = queryFulfilled.then(({ data }) => {
          dispatch(
            api.util.updateQueryData("getAuthUser", undefined, (draft) => {
              if (draft) {
                draft.userInfo = data;
              }
            }),
          );
          return { data };
        });
        await withToast(updateAuthUser, {
          success: "Settings updated successfully!",
          error: "Failed to update settings.",
        });
      },
    }),
  }),
});

export const {
  useGetAuthUserQuery,
  useUpdateTenantSettingsMutation,
  useUpdateManagerSettingsMutation,
} = api;
