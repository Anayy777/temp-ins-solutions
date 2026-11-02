"use server";

import { company, interests } from "@/lib/site";

export type ContactState = {
  status: "idle" | "sent" | "error" | "fallback";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; interest: string; message: string };
  mailto?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(data: FormData, key: string, max: number) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function sendContact(
  _previous: ContactState,
  data: FormData,
): Promise<ContactState> {
  // Honeypot: bots fill hidden fields; pretend success.
  if (text(data, "website", 200)) return { status: "sent" };

  const values = {
    name: text(data, "name", 120),
    email: text(data, "email", 200),
    interest: text(data, "interest", 80),
    message: text(data, "message", 4000),
  };
  if (!(interests as readonly string[]).includes(values.interest))
    values.interest = interests[interests.length - 1];

  const errors: NonNullable<ContactState["errors"]> = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (values.message.length < 10)
    errors.message = "Please tell us a little more (at least 10 characters).";
  if (Object.keys(errors).length)
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors,
      values,
    };

  const subject = `Website enquiry: ${values.interest}`;
  const body = `${values.message}\n\nFrom: ${values.name} <${values.email}>`;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  // Delivery is optional: without credentials we hand the visitor a ready-made email instead.
  if (!key || !from)
    return {
      status: "fallback",
      message:
        "Our online form isn’t connected yet. Your message is ready to send by email instead.",
      values,
      mailto: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || company.email],
        reply_to: values.email,
        subject,
        text: body,
      }),
    });
    if (!response.ok) throw new Error(String(response.status));
    return { status: "sent" };
  } catch {
    return {
      status: "fallback",
      message: `We couldn’t send your message just now. Please email ${company.email} directly.`,
      values,
      mailto: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }
}
