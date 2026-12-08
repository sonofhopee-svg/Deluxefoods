import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Deluxe Foods account to track orders and reorder favourites.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <section className="band-cream py-20 lg:py-28">
      <div className="container-site">
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <p className="eyebrow justify-center">— Welcome Back —</p>
            <h1 className="mt-5 font-serif text-[clamp(1.9rem,4vw,2.6rem)] text-charcoal">Sign in to your account</h1>
            <p className="mt-3 text-[14px] text-muted">
              Faster checkout, order history and live tracking — all in one place.
            </p>
          </div>
          <div className="mt-10 border border-ink/12 bg-white p-8 sm:p-10">
            <LoginForm />
          </div>
        </div>
      </div>
    </section>
  );
}
