"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Field, ConsentCheckbox, Honeypot } from "../forms/Field";
import { ErrorBanner, Spinner } from "../forms/FormStatus";
import Button from "../ui/Button";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { pricing, quoteServices } from "@/data/pricing";
import { usePricing } from "./PricingContext";

export default function QuoteForm() {
  const { currency, interest } = usePricing();
  const { status, errors, message, handleSubmit } = useFormSubmit("/api/quote", "/thank-you?form=quote");
  const [text, setText] = useState("");
  const busy = status === "sending" || status === "success";
  const priceCurrency = pricing[currency] ? currency : "INR";

  // Package buttons pre-fill the message, without overwriting anything the visitor typed.
  useEffect(() => {
    if (!interest) return;
    setText((t) => (!t || t.startsWith("I’m interested in: ") ? `I’m interested in: ${interest}.` : t));
  }, [interest]);

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <Honeypot />
      <input type="hidden" name="currency" value={currency} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" error={errors.name} />
        <Field label="Business email" name="email" type="email" required autoComplete="email" error={errors.email} />
        <Field label="Company name" name="company" required autoComplete="organization" error={errors.company} />
        <Field
          key={priceCurrency}
          as="select"
          label="Budget range"
          name="budget"
          required
          options={pricing[priceCurrency].budgets}
          placeholder="Select a budget range"
          error={errors.budget}
        />
      </div>

      <fieldset aria-describedby={errors.services ? "quote-services-error" : undefined}>
        <legend className="mb-2 text-sm font-medium text-navy">
          Services you need<span className="text-action"> *</span>
        </legend>
        <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
          {quoteServices.map((s) => (
            <label key={s} className="flex min-h-[40px] cursor-pointer items-center gap-2.5 text-sm">
              <input type="checkbox" name="services" value={s} className="h-5 w-5 shrink-0 accent-action" />
              {s}
            </label>
          ))}
        </div>
        {errors.services && (
          <p id="quote-services-error" className="mt-1.5 text-sm text-red-600">{errors.services}</p>
        )}
      </fieldset>

      <Field
        as="textarea"
        label="Message"
        name="message"
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tell us briefly about your goals"
        error={errors.message}
      />

      <ConsentCheckbox error={errors.consent}>
        I agree to the{" "}
        <Link href="/privacy-policy" className="font-medium text-action underline">Privacy Policy</Link>{" "}
        and to being contacted about my enquiry. <span className="text-action">*</span>
      </ConsentCheckbox>

      <ErrorBanner message={status === "error" ? message : ""} />

      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? (
          <>
            <Spinner /> Sending…
          </>
        ) : (
          "Get a Custom Quote"
        )}
      </Button>
    </form>
  );
}
