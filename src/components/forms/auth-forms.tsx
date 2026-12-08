"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { loginAction, registerAction, type FormState } from "@/lib/actions";

const initial: FormState = { ok: false };

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);
  const router = useRouter();

  useEffect(() => {
    if (state.ok) {
      router.refresh();
      router.push("/account");
    }
  }, [state, router]);

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="lg-email" className="label-field">Email</label>
        <input id="lg-email" name="email" type="email" required className="input-field" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="lg-password" className="label-field">Password</label>
        <input id="lg-password" name="password" type="password" required className="input-field" autoComplete="current-password" />
      </div>
      {state.error && (
        <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">{state.error}</p>
      )}
      <button type="submit" disabled={pending} className="btn-fill w-full disabled:cursor-wait disabled:opacity-70">
        {pending ? "Signing in…" : "Sign In"}
      </button>
      <p className="text-center text-[13.5px] text-muted">
        New to Deluxe Foods?{" "}
        <Link href="/register" className="link-underline">
          Create an account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initial);
  const router = useRouter();

  useEffect(() => {
    if (state.ok) {
      router.refresh();
      router.push("/account");
    }
  }, [state, router]);

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="rg-name" className="label-field">Full Name</label>
        <input id="rg-name" name="name" required className="input-field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="rg-email" className="label-field">Email</label>
        <input id="rg-email" name="email" type="email" required className="input-field" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="rg-phone" className="label-field">Phone (optional)</label>
        <input id="rg-phone" name="phone" type="tel" className="input-field" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="rg-password" className="label-field">Password (min. 8 characters)</label>
        <input id="rg-password" name="password" type="password" required minLength={8} className="input-field" autoComplete="new-password" />
      </div>
      {state.error && (
        <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">{state.error}</p>
      )}
      <button type="submit" disabled={pending} className="btn-fill w-full disabled:cursor-wait disabled:opacity-70">
        {pending ? "Creating account…" : "Create Account"}
      </button>
      <p className="text-center text-[13.5px] text-muted">
        Already have an account?{" "}
        <Link href="/login" className="link-underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
