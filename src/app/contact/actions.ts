"use server";

import { z } from "zod";
import { sendEnquiry } from "@/lib/mailer";
import { site } from "@/lib/site";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Tell us who you are." })
    .max(120, { error: "That name is longer than we can store." }),
  email: z
    .email({ error: "A work email address, so the reply reaches you." })
    .max(180),
  company: z
    .string()
    .trim()
    .max(160, { error: "That organisation name is too long." })
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(20, { error: "A sentence or two about the problem is enough." })
    .max(4000, { error: "Please keep this under 4000 characters." }),
  /** Hidden field: real people leave it empty. */
  ref: z.string().max(0, { error: "Rejected." }).optional().default(""),
});

export type ConsultationState = {
  status: "idle" | "sent" | "error" | "invalid";
  /** Shown above the form. */
  message?: string;
  errors?: Partial<Record<"name" | "email" | "company" | "message", string[]>>;
  /** Kept so a failed submission does not lose what was typed. */
  values?: { name: string; email: string; company: string; message: string };
};

export const initialConsultationState: ConsultationState = { status: "idle" };

/**
 * Handles a consultation enquiry: validate, then deliver by email.
 *
 * If the deployment has no mail credentials the visitor is told plainly and
 * given the direct address — a form that silently reports success while
 * discarding the enquiry is worse than no form at all.
 */
export async function submitConsultation(
  _previous: ConsultationState,
  formData: FormData,
): Promise<ConsultationState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    message: formData.get("message"),
    ref: formData.get("ref"),
  };

  const parsed = schema.safeParse(raw);

  const values = {
    name: typeof raw.name === "string" ? raw.name : "",
    email: typeof raw.email === "string" ? raw.email : "",
    company: typeof raw.company === "string" ? raw.company : "",
    message: typeof raw.message === "string" ? raw.message : "",
  };

  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);

    return {
      status: "invalid",
      message: "Two or three details need correcting before this can be sent.",
      errors: {
        name: fieldErrors.name,
        email: fieldErrors.email,
        company: fieldErrors.company,
        message: fieldErrors.message,
      },
      values,
    };
  }

  const result = await sendEnquiry({
    name: parsed.data.name,
    email: parsed.data.email,
    company: parsed.data.company,
    message: parsed.data.message,
    submittedAt: new Date().toISOString(),
  });

  if (result.status === "sent") {
    return {
      status: "sent",
      message:
        "Received. You will get a reply from a person, usually within one working day.",
    };
  }

  return {
    status: "error",
    message:
      result.status === "unconfigured"
        ? `This form is not connected to an inbox on this deployment yet. Please email ${site.email} directly — it reaches the same people.`
        : `We could not send that just now. Please email ${site.email} directly, or call one of the numbers listed.`,
    values,
  };
}
