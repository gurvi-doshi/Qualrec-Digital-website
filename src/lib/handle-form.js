// Builds a POST handler for an API route: rate limit -> spam check -> validate -> email.
import { NextResponse } from "next/server";
import { validate } from "./validate";
import { sendFormEmails } from "./mailer";
import { rateLimit } from "./rate-limit";

export function createFormHandler({ formName, schema }) {
  return async function POST(request) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (!rateLimit(`${formName}:${ip}`)) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }

    // Honeypot: real visitors never see or fill this hidden field, bots usually do.
    if (body?._gotcha) {
      return NextResponse.json({ ok: true });
    }

    const { data, errors } = validate(body, schema);
    if (errors) {
      return NextResponse.json(
        { ok: false, error: "Please check the highlighted fields.", errors },
        { status: 400 }
      );
    }

    try {
      await sendFormEmails({ formName, schema, data });
    } catch (err) {
      console.error(`[${formName}] email failed:`, err.message);
      return NextResponse.json(
        { ok: false, error: "Sorry, we couldn't send your message right now. Please try again shortly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  };
}
