"use client";

import { Loader2 } from "lucide-react";

import { SettingsForm } from "@/components/partials/SettingsForm";
import { useGetAuthUserQuery, useUpdateTenantSettingsMutation } from "@/store/api";

export default function TenantsSettings() {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  const [updateTenant] = useUpdateTenantSettingsMutation();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold">Tenant Settings</h1>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Set your account preferences and personal information
        </p>
      </div>
      {isLoading || !authUser ? (
        <div className="flex h-80 items-center justify-center">
          <Loader2 className="animate-spin text-primary-500" />
        </div>
      ) : (
        <SettingsForm
          initialData={{
            name: authUser.userInfo.name,
            email: authUser.userInfo.email,
            phoneNumber: authUser.userInfo.phoneNumber,
          }}
          onSubmit={async (data) => {
            await updateTenant({
              cognitoId: authUser.cognitoInfo.userId,
              ...data,
            });
          }}
          userRole="tenant"
        />
      )}
    </div>
  );
}
