"use client";

import { Loader2 } from "lucide-react";

import { SettingsForm } from "@/components/partials/SettingsForm";
import { useGetAuthUserQuery, useUpdateManagerSettingsMutation } from "@/store/api";

export default function ManagersSettings() {
  const { data: authUser, isLoading } = useGetAuthUserQuery();
  const [updateManager] = useUpdateManagerSettingsMutation();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold">Manager Settings</h1>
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
            await updateManager({
              cognitoId: authUser.cognitoInfo.userId,
              ...data,
            });
          }}
          userRole="manager"
        />
      )}
    </div>
  );
}
