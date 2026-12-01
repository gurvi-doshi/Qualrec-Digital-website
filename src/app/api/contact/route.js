import { createFormHandler } from "@/lib/handle-form";
import { contactSchema } from "@/lib/forms";

export const runtime = "nodejs";

export const POST = createFormHandler({ formName: "Contact enquiry", schema: contactSchema });
