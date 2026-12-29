"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SettingsFormData, settingsSchema } from "@/lib/schemas";

interface SettingsFormProps {
  initialData: SettingsFormData;
  onSubmit: (data: SettingsFormData) => Promise<void>;
  userRole: User["userRole"];
}

export const SettingsForm = ({ initialData, onSubmit, userRole }: SettingsFormProps) => {
  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialData,
  });

  const formId = `${userRole}-settings-form-${useId()}`;
  const fieldsIds: Record<keyof SettingsFormData, string> = {
    name: `${userRole}-settings-name-${useId()}`,
    email: `${userRole}-settings-email-${useId()}`,
    phoneNumber: `${userRole}-settings-phone-number-${useId()}`,
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
    if (isEditMode) {
      form.reset(initialData);
    }
  };

  const handleSubmit = async (data: SettingsFormData) => {
    await onSubmit(data);
    setIsEditMode(false);
  };

  return (
    <Card>
      <CardContent>
        <form className="grid gap-8" id={formId} onSubmit={form.handleSubmit(handleSubmit)}>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={fieldsIds[field.name]}>Name</FieldLabel>
                  <Input
                    {...field}
                    id={fieldsIds[field.name]}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    disabled={!isEditMode}
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={fieldsIds[field.name]}>Email</FieldLabel>
                  <Input
                    {...field}
                    id={fieldsIds[field.name]}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    disabled={!isEditMode}
                    type="email"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name="phoneNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={fieldsIds[field.name]}>Phone Number</FieldLabel>
                  <Input
                    {...field}
                    id={fieldsIds[field.name]}
                    aria-invalid={fieldState.invalid}
                    autoComplete="off"
                    disabled={!isEditMode}
                    type="tel"
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Field orientation="horizontal">
              <Button
                type="button"
                variant={isEditMode ? "outline" : "filled"}
                color={isEditMode ? "danger" : "primary"}
                onClick={toggleEditMode}
              >
                {isEditMode ? "Cancel" : "Edit"}
              </Button>
              {isEditMode && <Button type="submit">Save Changes</Button>}
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};
