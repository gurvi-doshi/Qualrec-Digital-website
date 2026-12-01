import { createFormHandler } from "@/lib/handle-form";
import { auditSchema } from "@/lib/forms";

export const runtime = "nodejs";

export const POST = createFormHandler({ formName: "Website audit request", schema: auditSchema });
