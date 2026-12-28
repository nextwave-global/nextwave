"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle, Loader2, Send } from "lucide-react";
import { AssessmentBrief } from "@/components/careers/AssessmentBrief";
import { controlProps, Field } from "@/components/careers/fields";
import { CAREER_ROLES, getRole } from "@/data/careers";
import { clearDraft, loadDraft, saveDraft } from "@/lib/application-draft";
import {
  AVAILABILITY,
  LEVELS,
  LIMITS,
  parseApplication,
  validateApplication,
  type ApplicationErrors,
  type ApplicationInput,
} from "@/lib/applications";
import { SITE } from "@/lib/site";

type Fields = Omit<ApplicationInput, "assessment">;

const EMPTY: Fields = {
  roleSlug: "",
  fullName: "",
  email: "",
  phone: "",
  university: "",
  course: "",
  level: "",
  experience: "",
  motivation: "",
  portfolio: "",
  availability: "",
};

const noopSubscribe = () => () => {};

/** Remounts once in the browser so the saved draft can be restored safely. */
export function ApplicationForm({ initialRole }: { initialRole: string }) {
  const inBrowser = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return (
    <FormBody
      key={inBrowser ? "browser" : "server"}
      initialRole={initialRole}
      restoreDraft={inBrowser}
    />
  );
}

function FormBody({
  initialRole,
  restoreDraft,
}: {
  initialRole: string;
  restoreDraft: boolean;
}) {
  const [draft] = useState(() =>
    restoreDraft ? loadDraft() : { fields: {}, answers: {} },
  );
  const [fields, setFields] = useState<Fields>(() => {
    const merged: Fields = { ...EMPTY, ...draft.fields };
    if (initialRole) merged.roleSlug = initialRole;
    // The saved role may have closed since
    if (!getRole(merged.roleSlug)?.open) merged.roleSlug = "";
    return merged;
  });
  const [answers, setAnswers] = useState<Record<string, string>>(draft.answers);
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [formError, setFormError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const edited = useRef(false);

  const role = getRole(fields.roleSlug);
  const assessment = answers[fields.roleSlug] ?? "";

  useEffect(() => {
    if (!edited.current || state === "sent") return;
    const timer = setTimeout(
      () => saveDraft({ fields: { ...fields }, answers }),
      400,
    );
    return () => clearTimeout(timer);
  }, [fields, answers, state]);

  useEffect(() => {
    if (state === "sent") doneRef.current?.focus();
  }, [state]);

  const clearError = (name: string) =>
    setErrors((prev) => ({ ...prev, [name]: undefined }));

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    edited.current = true;
    setFields((prev) => ({ ...prev, [name]: value }));
    clearError(name);
    if (name === "roleSlug") clearError("assessment");
  };

  const showErrors = (next: ApplicationErrors) => {
    setErrors(next);
    // Take people straight to the first problem, in page order
    const names = Object.keys(next);
    const first = Array.from(formRef.current?.elements ?? []).find((el) =>
      names.includes(el.getAttribute("name") ?? ""),
    );
    if (first instanceof HTMLElement) first.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setFormError("");

    const input = parseApplication({ ...fields, assessment });
    const problems = validateApplication(input);
    if (Object.keys(problems).length > 0) {
      setFormError("Please check the highlighted fields.");
      showErrors(problems);
      return;
    }

    setState("sending");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fields) showErrors(data.fields);
        throw new Error(
          data.error || "Could not send your application. Please try again.",
        );
      }
      clearDraft();
      setEmailSent(Boolean(data.emailSent));
      setState("sent");
    } catch (err) {
      setState("idle");
      setFormError(
        err instanceof TypeError
          ? "We couldn't reach the server. Check your connection and try again."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      );
    }
  };

  if (state === "sent") {
    return (
      <div className="bg-[#1a1a1a] border border-[#c9a84c]/30 rounded-2xl p-8 text-center">
        <CheckCircle className="w-12 h-12 text-[#c9a84c] mx-auto mb-4" />
        <h2
          ref={doneRef}
          tabIndex={-1}
          className="text-2xl font-bold text-white mb-2"
        >
          Application sent
        </h2>
        <p className="text-[#b8b0a8] mb-6">
          Thank you for applying to be our {role?.title}.{" "}
          {emailSent
            ? "We've emailed you a confirmation. If you can't see it, check your spam folder."
            : "We've saved your application and will contact you using the details you gave us."}
        </p>
        <Link
          href="/events"
          className="inline-flex items-center justify-center px-6 py-3 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-full text-sm transition-all active:scale-95"
        >
          Browse our events
        </Link>
      </div>
    );
  }

  const input = (
    name: keyof Fields,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <input
      required
      maxLength={LIMITS.short}
      value={fields[name]}
      onChange={onChange}
      {...controlProps(name, errors[name])}
      {...props}
    />
  );

  const select = (
    name: "level" | "availability",
    placeholder: string,
    options: readonly string[],
  ) => (
    <select
      required
      value={fields[name]}
      onChange={onChange}
      {...controlProps(name, errors[name])}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-12">
      <fieldset className="space-y-5">
        <legend className="text-xl font-bold text-white mb-5">
          1. Choose your role
        </legend>
        <Field
          name="roleSlug"
          label="Preferred position"
          error={errors.roleSlug}
        >
          <select
            required
            value={fields.roleSlug}
            onChange={onChange}
            {...controlProps("roleSlug", errors.roleSlug)}
          >
            <option value="">Select a role</option>
            {CAREER_ROLES.filter((r) => r.open).map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.title}
              </option>
            ))}
          </select>
        </Field>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="text-xl font-bold text-white mb-5">
          2. About you
        </legend>
        <Field name="fullName" label="Full name" error={errors.fullName}>
          {input("fullName", { autoComplete: "name" })}
        </Field>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field name="email" label="Email address" error={errors.email}>
            {input("email", { type: "email", autoComplete: "email" })}
          </Field>
          <Field
            name="phone"
            label="Phone or WhatsApp number"
            error={errors.phone}
          >
            {input("phone", { type: "tel", autoComplete: "tel" })}
          </Field>
          <Field name="university" label="University" error={errors.university}>
            {input("university")}
          </Field>
          <Field name="course" label="Course of study" error={errors.course}>
            {input("course")}
          </Field>
          <Field name="level" label="Current level" error={errors.level}>
            {select("level", "Select your level", LEVELS)}
          </Field>
          <Field
            name="availability"
            label="Weekly availability"
            error={errors.availability}
          >
            {select("availability", "Select your availability", AVAILABILITY)}
          </Field>
        </div>
        <Field
          name="motivation"
          label="Why do you want to join NextWave Global?"
          error={errors.motivation}
          hint={`At least ${LIMITS.motivation.min} characters. ${fields.motivation.length}/${LIMITS.motivation.max}`}
        >
          <textarea
            required
            rows={5}
            maxLength={LIMITS.motivation.max}
            value={fields.motivation}
            onChange={onChange}
            {...controlProps("motivation", errors.motivation, true)}
          />
        </Field>
        <Field
          name="experience"
          label="Previous experience"
          optional
          error={errors.experience}
        >
          <textarea
            rows={4}
            maxLength={LIMITS.experience}
            value={fields.experience}
            onChange={onChange}
            {...controlProps("experience", errors.experience)}
          />
        </Field>
        <Field
          name="portfolio"
          label="Portfolio or work samples"
          optional
          error={errors.portfolio}
          hint="Paste links to your work, one per line. Make sure anyone with the link can open them."
        >
          <textarea
            rows={3}
            maxLength={LIMITS.portfolio}
            value={fields.portfolio}
            onChange={onChange}
            placeholder="https://"
            {...controlProps("portfolio", errors.portfolio, true)}
          />
        </Field>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="text-xl font-bold text-white mb-5">
          3. Assessment
        </legend>
        {role ? (
          <>
            <div className="bg-[#1a1a1a] border border-[#333333] rounded-2xl p-5 md:p-6">
              <AssessmentBrief role={role} />
            </div>
            <Field
              name="assessment"
              label="Your response"
              error={errors.assessment}
              hint={`At least ${LIMITS.assessment.min} characters. ${assessment.length}/${LIMITS.assessment.max}`}
            >
              <textarea
                required
                rows={12}
                maxLength={LIMITS.assessment.max}
                value={assessment}
                onChange={(e) => {
                  const { value } = e.target;
                  edited.current = true;
                  setAnswers((prev) => ({ ...prev, [role.slug]: value }));
                  clearError("assessment");
                }}
                {...controlProps("assessment", errors.assessment, true)}
              />
            </Field>
          </>
        ) : (
          <p className="text-sm text-[#b8b0a8]">
            Choose a role above to see its assessment.
          </p>
        )}
      </fieldset>

      {/* Honeypot: hidden from people, tempting to bots */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="space-y-4">
        <div role="alert">
          {formError && (
            <p className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300 text-sm">
              {formError}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="w-full py-4 bg-[#c9a84c] hover:bg-[#a8873a] text-[#0d0d0d] font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 active:scale-95"
        >
          {state === "sending" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Sending...
            </>
          ) : (
            <>
              Send application <Send className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="text-xs text-[#b8b0a8] leading-relaxed">
          Only the NextWave Global team sees your application. Your draft is
          saved on this device until you send it. Need help? Email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-[#c9a84c] hover:underline break-all"
          >
            {SITE.email}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
