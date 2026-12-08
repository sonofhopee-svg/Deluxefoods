"use server";

import { z } from "zod";
import db from "./db";
import { registerUser, authenticate, createSession, destroySession } from "./auth";

export type FormState = { ok: boolean; error?: string; message?: string };

const phone = z.string().trim().max(30);

export async function submitContactEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().trim().min(2, "Please enter your name."),
    email: z.string().trim().email("Please enter a valid email address."),
    phone: phone.optional().or(z.literal("")),
    subject: z.string().trim().max(160).optional().or(z.literal("")),
    message: z.string().trim().min(10, "Please write a short message (10+ characters).").max(2000),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

  db.prepare("INSERT INTO enquiries (type, name, email, phone, subject, message) VALUES (?,?,?,?,?,?)").run(
    "contact",
    parsed.data.name,
    parsed.data.email,
    parsed.data.phone ?? "",
    parsed.data.subject || "General enquiry",
    parsed.data.message
  );
  return { ok: true, message: "Thank you for reaching out — our team replies within one business day." };
}

export async function submitCorporateEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().trim().min(2, "Please enter your name."),
    company: z.string().trim().min(2, "Please enter your organisation."),
    email: z.string().trim().email("Please enter a valid work email."),
    phone: z.string().trim().min(7, "Please enter a valid phone number."),
    service: z.string().trim().min(2, "Please choose a service."),
    headcount: z.string().trim().max(40).optional().or(z.literal("")),
    message: z.string().trim().min(10, "Please describe your requirement briefly.").max(2000),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

  db.prepare("INSERT INTO enquiries (type, name, email, phone, company, subject, message, meta) VALUES (?,?,?,?,?,?,?,?)").run(
    "corporate",
    parsed.data.name,
    parsed.data.email,
    parsed.data.phone,
    parsed.data.company,
    parsed.data.service,
    parsed.data.message,
    parsed.data.headcount ? JSON.stringify({ headcount: parsed.data.headcount }) : ""
  );
  return { ok: true, message: "Received — a corporate account manager will contact you with a tailored quote." };
}

export async function submitLogisticsQuote(_prev: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().trim().min(2, "Please enter your name."),
    company: z.string().trim().max(160).optional().or(z.literal("")),
    email: z.string().trim().email("Please enter a valid email address."),
    phone: z.string().trim().min(7, "Please enter a valid phone number."),
    volume: z.string().trim().max(160).optional().or(z.literal("")),
    area: z.string().trim().min(2, "Please tell us your delivery area."),
    frequency: z.string().trim().max(80).optional().or(z.literal("")),
    message: z.string().trim().min(10, "Please describe what you need moved or supplied.").max(2000),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

  db.prepare("INSERT INTO enquiries (type, name, email, phone, company, subject, message, meta) VALUES (?,?,?,?,?,?,?,?)").run(
    "logistics",
    parsed.data.name,
    parsed.data.email,
    parsed.data.phone,
    parsed.data.company || "",
    "Logistics quote request",
    parsed.data.message,
    JSON.stringify({ area: parsed.data.area, volume: parsed.data.volume || "", frequency: parsed.data.frequency || "" })
  );
  return { ok: true, message: "Request received — our logistics desk will confirm coverage for your area and send a quote." };
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().trim().min(2, "Please enter your name."),
    email: z.string().trim().email("Please enter a valid email address."),
    phone: phone.optional().or(z.literal("")),
    password: z.string().min(8, "Password must be at least 8 characters."),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

  const result = registerUser({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? "",
    password: parsed.data.password,
  });
  if (!result.ok) return { ok: false, error: result.error };

  await createSession(result.user.id);
  return { ok: true, message: "Welcome to Deluxe Foods." };
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    email: z.string().trim().email("Please enter a valid email address."),
    password: z.string().min(1, "Please enter your password."),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

  const user = authenticate(parsed.data.email, parsed.data.password);
  if (!user) return { ok: false, error: "Incorrect email or password." };

  await createSession(user.id);
  return { ok: true, message: `Welcome back, ${user.name.split(" ")[0]}.` };
}

export async function logoutAction(): Promise<void> {
  await destroySession();
}
