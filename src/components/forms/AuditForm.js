"use client";

import Link from "next/link";
import { Field, ConsentCheckbox, Honeypot } from "./Field";
import { ErrorBanner, Spinner } from "./FormStatus";
import Button from "../ui/Button";
import { useFormSubmit } from "@/hooks/useFormSubmit";

export default function AuditForm() {
  const { status, errors, message, handleSubmit } = useFormSubmit("/api/audit", "/thank-you?form=audit");
  const busy = status === "sending" || status === "success";

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" error={errors.name} />
        <Field label="Business email" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Field
          label="Website address"
          name="website"
          type="url"
          required
          autoComplete="url"
          placeholder="https://"
          error={errors.website}
        />
        <Field label="Country" name="country" required autoComplete="country-name" error={errors.country} />
      </div>
      <ConsentCheckbox error={errors.consent}>
        I agree to the{" "}
        <Link href="/privacy-policy" className="font-medium text-action underline">
          Privacy Policy
        </Link>{" "}
        and to being contacted about my audit. <span className="text-action">*</span>
      </ConsentCheckbox>

      <ErrorBanner message={status === "error" ? message : ""} />

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy}>
          {busy ? (
            <>
              <Spinner /> Sending…
            </>
          ) : (
            "Get a Free Website Audit"
          )}
        </Button>
        <p className="text-sm text-charcoal/70">We only use your details to send your audit.</p>
      </div>
    </form>
  );
}
