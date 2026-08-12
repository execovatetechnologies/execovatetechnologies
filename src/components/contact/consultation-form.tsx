"use client";

import { useActionState, useId } from "react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import {
  initialConsultationState,
  submitConsultation,
} from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Consultation form. Four fields, because a longer form gets fewer and worse
 * enquiries. Validation is server-side (the action is the single source of
 * truth) with native constraints for immediate feedback.
 */
export function ConsultationForm() {
  const [state, formAction, pending] = useActionState(
    submitConsultation,
    initialConsultationState,
  );

  const ids = {
    name: useId(),
    email: useId(),
    company: useId(),
    message: useId(),
  };

  if (state.status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-start rounded-4xl border border-brand-600/30 bg-brand-50 p-8 sm:p-10"
      >
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-brand-400/25 text-brand-800">
          <Check aria-hidden strokeWidth={2} className="size-5" />
        </span>
        <h3 className="mt-6 text-title-2xs font-medium text-ink">
          Thank you — that has reached us.
        </h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
          {state.message}
        </p>
        <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-soft/75">
          If it is urgent, call one of the numbers listed alongside this form
          rather than waiting for the reply.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      className="relative rounded-4xl border border-steel-950/8 bg-white p-7 shadow-elevate sm:p-9"
    >
      <p className="eyebrow text-brand-700">Book a consultation</p>
      <h2 className="mt-5 text-title-sm font-medium text-ink">
        Four fields. No sales sequence.
      </h2>
      <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-ink-soft">
        The reply comes from someone who would be working on the engagement, not
        from a qualification team.
      </p>

      {/* Success returns above, so any message left here is a failure state. */}
      {state.message ? (
        <p
          role="alert"
          className={cn(
            "mt-7 flex gap-3 rounded-2xl border p-4 text-[0.875rem] leading-relaxed",
            state.status === "error"
              ? "border-amber-500/30 bg-amber-50 text-amber-900"
              : "border-steel-950/12 bg-canvas-muted text-ink-soft",
          )}
        >
          <AlertCircle aria-hidden strokeWidth={1.8} className="mt-px size-4 shrink-0" />
          {state.message}
        </p>
      ) : null}

      <div className="mt-8 space-y-6">
        <Field
          id={ids.name}
          name="name"
          label="Name"
          autoComplete="name"
          defaultValue={state.values?.name}
          error={state.errors?.name?.[0]}
          required
        />

        <Field
          id={ids.email}
          name="email"
          type="email"
          label="Work email"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.errors?.email?.[0]}
          required
        />

        <Field
          id={ids.company}
          name="company"
          label="Company"
          hint="Optional"
          autoComplete="organization"
          defaultValue={state.values?.company}
          error={state.errors?.company?.[0]}
        />

        <Field
          id={ids.message}
          name="message"
          label="What can we help with?"
          hint="The process or system that costs the most to run is a good place to start"
          multiline
          defaultValue={state.values?.message}
          error={state.errors?.message?.[0]}
          required
        />
      </div>

      {/* Honeypot: hidden from people, tempting to naive bots. */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="ref">Reference</label>
        <input id="ref" name="ref" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="brand" size="lg" disabled={pending}>
          {pending ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            "Request a consultation"
          )}
        </Button>

        <p className="text-[0.75rem] leading-relaxed text-ink-soft/70 sm:max-w-[16rem]">
          We use these details to reply to your enquiry. Nothing is added to a
          marketing list.
        </p>
      </div>
    </form>
  );
}

/* ==========================================================================
   Field
   ========================================================================== */

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  multiline?: boolean;
  autoComplete?: string;
  defaultValue?: string;
};

function Field({
  id,
  name,
  label,
  type = "text",
  hint,
  error,
  required,
  multiline,
  autoComplete,
  defaultValue,
}: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");

  const shared = {
    id,
    name,
    required,
    autoComplete,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: cn(
      "w-full rounded-2xl border bg-canvas-muted px-4 py-3.5 text-[0.9375rem] text-ink",
      "transition-[border-color,background-color,box-shadow] duration-300",
      "placeholder:text-ink-soft/45 focus:bg-white focus:outline-none",
      error
        ? "border-red-500/50 focus:border-red-500"
        : "border-steel-950/10 focus:border-brand-500",
    ),
  };

  return (
    <div>
      <div className="mb-2.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <label
          htmlFor={id}
          className="text-[0.875rem] font-medium text-ink sm:shrink-0"
        >
          {label}
          {required ? (
            <span aria-hidden className="ml-1 text-brand-600">
              *
            </span>
          ) : null}
        </label>
        {hint ? (
          <span
            id={`${id}-hint`}
            className="text-[0.75rem] text-ink-soft/60 sm:max-w-[18rem] sm:text-right"
          >
            {hint}
          </span>
        ) : null}
      </div>

      {multiline ? (
        <textarea {...shared} rows={5} className={cn(shared.className, "resize-y")} />
      ) : (
        <input {...shared} type={type} />
      )}

      {error ? (
        <p id={`${id}-error`} className="mt-2 text-[0.8125rem] text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
