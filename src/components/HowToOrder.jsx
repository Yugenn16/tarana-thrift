import { Camera } from "lucide-react";
import FacebookButton from "./FacebookButton";
import { useSettings } from "../context/SettingsContext";

export default function HowToOrder({ variant = "product" }) {
  const { settings } = useSettings();

  if (variant === "home") {
    const steps = [
      { title: "Find an item you love.", text: "Browse the catalog and pick your favorite piece." },
      { title: "Screenshot the item.", text: "Save the photo and details of what you want." },
      { title: `Send the screenshot to ${settings.name} on Facebook.`, text: "Message our official Facebook page with the screenshot." },
      { title: "Our team will assist you from there.", text: "We'll handle the next steps and get your items ready." },
    ];

    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6 md:py-20" aria-labelledby="how-to-order">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="how-to-order" className="font-display text-2xl font-semibold md:text-3xl">
            HOW TO ORDER
          </h2>
          <p className="mt-3 text-sm text-stone-500">
            No checkout, no payment forms. Just message us on Facebook.
          </p>
          <ol className="mt-10 grid gap-4 text-left sm:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-stone-900/5">
                <span className="font-display text-sm font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 text-sm font-semibold">{step.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-500">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex justify-center">
            <FacebookButton label="MESSAGE US ON FACEBOOK" size="lg" />
          </div>
        </div>
      </section>
    );
  }

  const steps = [
    "Screenshot the item you want.",
    `Send the screenshot to our official Facebook page ${settings.name}.`,
    "Our team will assist you with the next steps to get your chosen items.",
  ];

  return (
    <section
      className="mt-14 rounded-2xl border border-ink/10 bg-cream-dark p-6 md:p-10"
      aria-labelledby="how-to-order-product"
    >
      <h2 id="how-to-order-product" className="font-display text-xl font-semibold md:text-2xl">
        HOW TO ORDER
      </h2>
      <ol className="mt-6 space-y-5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-cream">
              {i + 1}
            </span>
            <div>
              <p className="flex items-start gap-2 text-sm font-medium md:text-base">
                <span className="sr-only">Step {i + 1}:</span>
                {step}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <FacebookButton label="MESSAGE US ON FACEBOOK" size="lg" />
        <span className="flex items-center gap-2 text-xs text-stone-500">
          <Camera className="h-4 w-4" aria-hidden="true" />
          Screenshot first, then tap the button above.
        </span>
      </div>
    </section>
  );
}