"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Sends a form to one of our API routes, shows errors, and goes to the thank-you page on success.
export function useFormSubmit(endpoint, successUrl = "/thank-you") {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    // Fields that appear more than once (tick box groups) are sent as a list.
    const data = Object.fromEntries(
      [...new Set(formData.keys())].map((key) => {
        const values = formData.getAll(key);
        return [key, values.length > 1 ? values : values[0]];
      })
    );

    setStatus("sending");
    setErrors({});
    setMessage("");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json.ok) {
        setErrors(json.errors || {});
        setMessage(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
      router.push(successUrl);
    } catch {
      setMessage("We couldn't send your message. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return { status, errors, message, handleSubmit };
}
