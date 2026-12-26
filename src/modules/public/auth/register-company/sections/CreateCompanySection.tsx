"use client";

import { MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FieldRow, FormError, TextField } from "@/components/form/FormField";
import { useDraft } from "@/components/form/useDraft";
import { isApiError } from "@/lib/apiError";
import { useSignOut } from "@/modules/shared/session/services/session.service.hooks";
import { authErrorMessage } from "../../auth-errors";
import { AuthButton } from "../../components/AuthButton";
import { AuthFrame } from "../../components/AuthFrame";
import { AuthHeading } from "../../components/AuthHeading";
import { RoadScene } from "../../components/RoadScene";
import { TextButton, TextLink } from "../../components/TextLink";
import { rememberCity } from "../new-company-city";
import { useCreateCompany } from "../services/company.service.hooks";

type TCreateCompanySectionProps = {
  // The person's current workspace, when they are adding another company.
  backHref: string | null;
};

// Screen 3.1.
export function CreateCompanySection(props: TCreateCompanySectionProps) {
  const { backHref } = props;
  const create = useCreateCompany();
  const signOut = useSignOut();
  const draft = useDraft({ name: "", address: "", city: "", phone: "" });
  const { name, address, city, phone } = draft.values;
  // Stays locked until the browser has moved on, so only one company is made.
  const [isLeaving, setLeaving] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (create.isPending || isLeaving) return;
    if (name.trim() === "") {
      draft.setErrors({ name: "Enter the company name." });
      return;
    }
    create.mutate(
      {
        name: name.trim(),
        address: address.trim() || undefined,
        city: city.trim() || undefined,
        phone: phone.trim() || undefined,
      },
      {
        onSuccess: (company) => {
          setLeaving(true);
          rememberCity(city.trim());
          const path = `/workspace/${company.slug}/onboarding`;
          window.location.assign(new URL(path, window.location.origin).href);
        },
        onError: (error) => {
          if (isApiError(error) && error.status === 503) {
            draft.setFormError("Nothing was saved, try again.");
          } else if (isApiError(error) && error.kind === "server") {
            draft.setFormError(authErrorMessage(error));
          } else {
            draft.fail(error, "name");
          }
        },
      },
    );
  };

  return (
    <AuthFrame
      headline="30 days to try everything"
      line="After 30 days your records stay readable."
      scene={<RoadScene kind="company" company={name.trim()} />}
    >
      <AuthHeading
        title="Name your company"
        line="Step 1 of 3. The trial begins when you press the button."
      />
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Company name"
          placeholder="City Traders"
          autoComplete="organization"
          autoFocus
          maxLength={120}
          value={name}
          error={draft.errors.name}
          onChange={(value) => draft.set("name", value)}
        />
        <TextField
          label="Address"
          placeholder="House 12, Road 5"
          isOptional
          icon={MapPin}
          autoComplete="street-address"
          maxLength={500}
          value={address}
          error={draft.errors.address}
          onChange={(value) => draft.set("address", value)}
        />
        <FieldRow>
          <TextField
            label="City"
            placeholder="Dhaka"
            isOptional
            autoComplete="address-level2"
            maxLength={80}
            value={city}
            error={draft.errors.city}
            onChange={(value) => draft.set("city", value)}
          />
          <TextField
            label="Phone"
            placeholder="01712 345678"
            isOptional
            type="tel"
            icon={Phone}
            autoComplete="tel"
            maxLength={20}
            value={phone}
            error={draft.errors.phone}
            onChange={(value) => draft.set("phone", value)}
          />
        </FieldRow>
        <FormError message={draft.formError} />
        <AuthButton type="submit" className="mt-2" isLoading={create.isPending || isLeaving}>
          Create company and start trial
        </AuthButton>
      </form>
      <p className="text-center text-body-sm text-muted">
        {backHref ? (
          <TextLink href={backHref}>Back to my workspace</TextLink>
        ) : (
          <TextButton isLoading={signOut.isPending} onClick={() => signOut.mutate()}>
            Log out
          </TextButton>
        )}
      </p>
    </AuthFrame>
  );
}
