"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions";
import { interests } from "@/lib/site";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values;

  if (state.status === "sent")
    return (
      <div className="form-success" role="status">
        <h3>Thank you. Message received.</h3>
        <p>We’ll get back to you shortly.</p>
      </div>
    );

  return (
    <form className="contact-form" action={action} noValidate>
      {state.message && (
        <p
          className={`form-note ${state.status === "error" ? "is-error" : ""}`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}{" "}
          {state.mailto && (
            <a className="inline-link" href={state.mailto}>
              Open email ↗
            </a>
          )}
        </p>
      )}
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          name="name"
          autoComplete="name"
          required
          defaultValue={v?.name}
          aria-invalid={!!state.errors?.name}
          aria-describedby={state.errors?.name ? "cf-name-err" : undefined}
        />
        {state.errors?.name && (
          <span className="field-error" id="cf-name-err">
            {state.errors.name}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={v?.email}
          aria-invalid={!!state.errors?.email}
          aria-describedby={state.errors?.email ? "cf-email-err" : undefined}
        />
        {state.errors?.email && (
          <span className="field-error" id="cf-email-err">
            {state.errors.email}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-interest">I’m interested in</label>
        <select id="cf-interest" name="interest" defaultValue={v?.interest}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-message">How can we help?</label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          defaultValue={v?.message}
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "cf-message-err" : undefined}
        />
        {state.errors?.message && (
          <span className="field-error" id="cf-message-err">
            {state.errors.message}
          </span>
        )}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}{" "}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
