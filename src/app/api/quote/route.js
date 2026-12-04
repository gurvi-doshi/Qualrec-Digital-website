import { createFormHandler } from "@/lib/handle-form";
import { quoteSchema } from "@/lib/forms";

export const runtime = "nodejs";

export const POST = createFormHandler({ formName: "Quote request", schema: quoteSchema });
