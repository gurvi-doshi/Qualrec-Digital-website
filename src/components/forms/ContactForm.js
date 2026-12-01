"use client";

import Link from "next/link";
import { Field, ConsentCheckbox, Honeypot } from "./Field";
import { ErrorBanner, Spinner } from "./FormStatus";
import Button from "../ui/Button";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { serviceOptions } from "@/lib/forms";

export default function ContactForm() {
  const { status, errors, message, handleSubmit } = useFormSubmit("/api/contact", "/thank-you");
  const busy = status === "sending" || status === "success";

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" error={errors.name} />
        <Field label="Business email" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Field label="Company name" name="company" required autoComplete="organization" error={errors.company} />
        <Field label="Website" name="website" type="url" autoComplete="url" placeholder="https://" error={errors.website} />
        <Field label="Country" name="country" required autoComplete="country-name" error={errors.country} />
        <Field
          as="select"
          label="Service you need"
          name="service"
          required
          options={serviceOptions}
          placeholder="Select a service"
          error={errors.service}
        />
      </div>
      <Field
        as="textarea"
        label="Tell us briefly about your requirements"
        name="message"
        required
        error={errors.message}
      />
      <ConsentCheckbox error={errors.consent}>
        I agree to the{" "}
        <Link href="/privacy-policy" className="font-medium text-action underline">
          Privacy Policy
        </Link>{" "}
        and to being contacted about my enquiry. <span className="text-action">*</span>
      </ConsentCheckbox>

      <ErrorBanner message={status === "error" ? message : ""} />

      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? (
          <>
            <Spinner /> Sending…
          </>
        ) : (
          "Send Enquiry"
        )}
      </Button>
    </form>
  );
}
