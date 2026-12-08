import type { Metadata } from "next";
import { RegisterForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a Deluxe Foods account for faster checkout, saved details and order tracking.",
  robots: { index: false, follow: true },
};

export default function RegisterPage() {
  return (
    <section className="band-cream py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <p className="eyebrow justify-center">— Join the Table —</p>
            <h1 className="mt-5 font-serif text-[clamp(1.9rem,4vw,2.6rem)] text-charcoal">Create your account</h1>
            <p className="mt-3 text-[14px] text-muted">
              One account for the restaurant, the shop and every delivery.
            </p>
          </div>
          <div className="mt-10 border border-ink/12 bg-white p-8 sm:p-10">
            <RegisterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
