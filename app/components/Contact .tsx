"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaInstagram, FaLinkedin, FaLocationDot, FaPhone } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { LuArrowUpRight, LuCalendarDays, LuSend } from "react-icons/lu";

// ---- Edit your details here ----
const PHONE = "+919381742037"; // used for the tel: link
const PHONE_LABEL = "+91 9381742037";
const INSTAGRAM_HANDLE = "Prashanth_mudhiraj_06";
const LINKEDIN_URL = "https://linkedin.com/in/your-username"; // TODO: your real profile URL
const LINKEDIN_LABEL = "Prashanth Kumar";
const EMAIL = "Prashanthpathigari@gmail.com";
const ADDRESS = "Your city, State, India"; // TODO: your location (a city is enough, no need for a full address)
const BOOKING_URL = "https://cal.com/prashanth-pathigari-jbluq4"; // TODO: your Calendly / Cal.com / Google Calendar link
// --------------------------------

// `href` is optional: an item without it is shown as plain text, not a link
const contacts: {
  label: string;
  href?: string;
  Icon: IconType;
  external?: boolean;
}[] = [
  { label: PHONE_LABEL, href: `tel:${PHONE}`, Icon: FaPhone },
  {
    label: INSTAGRAM_HANDLE,
    href: `https://instagram.com/${INSTAGRAM_HANDLE}`,
    Icon: FaInstagram,
    external: true,
  },
  { label: LINKEDIN_LABEL, href: LINKEDIN_URL, Icon: FaLinkedin, external: true },
  { label: EMAIL, href: `mailto:${EMAIL}`, Icon: SiGmail },
  { label: ADDRESS, Icon: FaLocationDot }, // no href = not clickable
];

type Values = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot: real people never fill this
};
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "error";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10)
    e.message = "Please write at least 10 characters.";
  return e;
}

const inputClass =
  "w-full rounded-xl border border-transparent bg-neutral-100 px-4 text-base text-black outline-none transition placeholder:text-neutral-500 focus:border-[#4F46E5] focus:bg-white focus:ring-4 focus:ring-[#4F46E5]/15 aria-[invalid=true]:border-red-500 aria-[invalid=true]:bg-red-50";

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-700">
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-red-600">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = (["name", "email", "message"] as const).find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data?.error ?? "Something went wrong.");

      setStatus("success");
      setFeedback("Thanks! Your message has been sent. I'll reply to your email soon.");
      setValues({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? `${err.message} You can also email me directly at ${EMAIL}.`
          : `Something went wrong. You can also email me directly at ${EMAIL}.`
      );
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 lg:px-12">
      <div className="grid gap-16 md:grid-cols-[1fr_1.1fr] md:gap-12 lg:gap-24">
        {/* ---------- Left: direct contact ---------- */}
        <div>
          <h2 className="text-5xl font-semibold tracking-tight text-black sm:text-6xl">
            Contact Me
          </h2>

          <ul className="mt-10 space-y-6 sm:mt-14">
            {contacts.map(({ label, href, Icon, external }) => {
              const icon = (
                // Fixed-width icon column keeps all the text on one left edge
                <span className="flex w-7 shrink-0 justify-center">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
              );
              const rowClass =
                "inline-flex items-center gap-4 text-lg font-medium text-black sm:text-xl";

              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`group ${rowClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5]`}
                    >
                      {icon}
                      <span className="break-all underline decoration-transparent decoration-2 underline-offset-4 transition group-hover:decoration-black">
                        {label}
                      </span>
                      {external && (
                        <LuArrowUpRight
                          className="h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden
                        />
                      )}
                    </a>
                  ) : (
                    // No href: plain text, nothing to click
                    <p className={rowClass}>
                      {icon}
                      <span className="break-words">{label}</span>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2.5 rounded-xl border-2 border-black bg-white px-5 py-3 text-base font-semibold text-black shadow-[3px_4px_0_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black motion-reduce:transition-none"
          >
            <LuCalendarDays className="h-5 w-5" aria-hidden />
            Book a meeting
          </a>
        </div>

        {/* ---------- Right: mail form ---------- */}
        <form onSubmit={onSubmit} noValidate className="relative">
          <h3 className="text-2xl font-semibold text-black">Send a Mail</h3>
          <p className="mt-1 text-neutral-600">
            Questions, ideas or a bug to report? Write to me here.
          </p>

          <div className="mt-8 space-y-5">
            <Field id="contact-name" label="Your name" required error={errors.name}>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                maxLength={80}
                value={values.name}
                onChange={(e) => set("name")(e.target.value)}
                placeholder="Your name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={`${inputClass} h-12`}
              />
            </Field>

            <Field id="contact-email" label="Your email" required error={errors.email}>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                maxLength={120}
                value={values.email}
                onChange={(e) => set("email")(e.target.value)}
                placeholder="example@gmail.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={`${inputClass} h-12`}
              />
            </Field>

            <Field id="contact-subject" label="Subject">
              <input
                id="contact-subject"
                type="text"
                maxLength={120}
                value={values.subject}
                onChange={(e) => set("subject")(e.target.value)}
                placeholder="Suggestion, found a bug, project idea…"
                className={`${inputClass} h-12`}
              />
            </Field>

            <Field id="contact-message" label="Message" required error={errors.message}>
              <textarea
                id="contact-message"
                rows={5}
                maxLength={2000}
                value={values.message}
                onChange={(e) => set("message")(e.target.value)}
                placeholder="Write your message here"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${inputClass} min-h-[8rem] resize-y py-3`}
              />
            </Field>

            {/* Honeypot: hidden from people, bots tend to fill it */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              value={values.website}
              onChange={(e) => set("website")(e.target.value)}
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />
          </div>

          <div className="mt-6 flex flex-col items-start gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#4F46E5] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-900/25 transition hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto motion-reduce:transition-none"
            >
              {status === "sending" ? (
                <>
                  <span
                    aria-hidden
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
                  />
                  Sending…
                </>
              ) : (
                <>
                  Send Mail
                  <LuSend className="h-4 w-4" aria-hidden />
                </>
              )}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${
                status === "success"
                  ? "text-emerald-700"
                  : status === "error"
                  ? "text-red-600"
                  : "text-transparent"
              }`}
            >
              {feedback || "\u00A0"}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
