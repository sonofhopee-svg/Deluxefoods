"use client";

import { useActionState } from "react";
import { submitContactEnquiry, submitCorporateEnquiry, submitLogisticsQuote, type FormState } from "@/lib/actions";

const initial: FormState = { ok: false };

function Status({ state }: { state: FormState }) {
  if (state.error) {
    return (
      <p role="alert" className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
        {state.error}
      </p>
    );
  }
  if (state.ok && state.message) {
    return (
      <p role="status" className="mt-5 border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] text-emerald-800">
        {state.message}
      </p>
    );
  }
  return null;
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button type="submit" disabled={pending} className="btn-fill w-full disabled:cursor-wait disabled:opacity-70">
      {pending ? "Sending…" : label}
    </button>
  );
}

/* ── Contact ─────────────────────────────────────────────────────────── */

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactEnquiry, initial);
  return (
    <form action={action} noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label-field">Full Name *</label>
          <input id="cf-name" name="name" required className="input-field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="label-field">Email *</label>
          <input id="cf-email" name="email" type="email" required className="input-field" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="cf-phone" className="label-field">Phone</label>
          <input id="cf-phone" name="phone" type="tel" className="input-field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="cf-subject" className="label-field">Subject</label>
          <input id="cf-subject" name="subject" className="input-field" placeholder="Compliment, question, order note…" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="label-field">Message *</label>
          <textarea id="cf-message" name="message" required rows={6} className="input-field resize-y" />
        </div>
      </div>
      <div className="mt-6">
        <Submit pending={pending} label="Send Message" />
        <Status state={state} />
      </div>
    </form>
  );
}

/* ── Corporate & Catering ────────────────────────────────────────────── */

export function CorporateEnquiryForm() {
  const [state, action, pending] = useActionState(submitCorporateEnquiry, initial);
  return (
    <form action={action} noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="co-name" className="label-field">Contact Name *</label>
          <input id="co-name" name="name" required className="input-field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="co-company" className="label-field">Organisation *</label>
          <input id="co-company" name="company" required className="input-field" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="co-email" className="label-field">Work Email *</label>
          <input id="co-email" name="email" type="email" required className="input-field" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="co-phone" className="label-field">Phone *</label>
          <input id="co-phone" name="phone" type="tel" required className="input-field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="co-service" className="label-field">Service Needed *</label>
          <select id="co-service" name="service" required className="input-field">
            <option value="">Choose a service…</option>
            <option>Corporate catering (events)</option>
            <option>Office meal supply (recurring)</option>
            <option>Wholesale food supply</option>
            <option>Bulk / retail packs</option>
            <option>Something else</option>
          </select>
        </div>
        <div>
          <label htmlFor="co-headcount" className="label-field">People / Volume</label>
          <input id="co-headcount" name="headcount" className="input-field" placeholder="e.g. 60 staff, weekly" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="co-message" className="label-field">Brief Description *</label>
          <textarea id="co-message" name="message" required rows={5} className="input-field resize-y" placeholder="Dates, location, preferences — anything that helps us quote accurately." />
        </div>
      </div>
      <div className="mt-6">
        <Submit pending={pending} label="Request a Quote" />
        <Status state={state} />
      </div>
    </form>
  );
}

/* ── Logistics quote ─────────────────────────────────────────────────── */

export function LogisticsQuoteForm() {
  const [state, action, pending] = useActionState(submitLogisticsQuote, initial);
  return (
    <form action={action} noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lq-name" className="label-field">Contact Name *</label>
          <input id="lq-name" name="name" required className="input-field" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="lq-company" className="label-field">Business (optional)</label>
          <input id="lq-company" name="company" className="input-field" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="lq-email" className="label-field">Email *</label>
          <input id="lq-email" name="email" type="email" required className="input-field" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="lq-phone" className="label-field">Phone *</label>
          <input id="lq-phone" name="phone" type="tel" required className="input-field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="lq-area" className="label-field">Pickup / Delivery Area *</label>
          <input id="lq-area" name="area" required className="input-field" placeholder="We confirm coverage for every area before quoting." />
        </div>
        <div>
          <label htmlFor="lq-frequency" className="label-field">Frequency</label>
          <select id="lq-frequency" name="frequency" className="input-field">
            <option value="">Choose…</option>
            <option>One-off</option>
            <option>Weekly</option>
            <option>Fortnightly</option>
            <option>Monthly</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lq-volume" className="label-field">Volume / Weight Estimate</label>
          <input id="lq-volume" name="volume" className="input-field" placeholder="e.g. 15 cartons chilled, 200kg dry goods" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lq-message" className="label-field">What needs to move? *</label>
          <textarea id="lq-message" name="message" required rows={5} className="input-field resize-y" />
        </div>
      </div>
      <div className="mt-6">
        <Submit pending={pending} label="Request a Logistics Quote" />
        <Status state={state} />
      </div>
    </form>
  );
}
