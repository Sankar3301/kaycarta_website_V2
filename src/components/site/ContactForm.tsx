import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

import { services } from "./services-data";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8">
        <CheckCircle2 className="size-8 text-brand" aria-hidden="true" />
        <h2 className="mt-4 text-2xl">Thank you for your enquiry</h2>
        <p className="mt-3 text-muted-foreground">
          Your details have been prepared for our team. If your matter is urgent, please call{" "}
          <a href="tel:+61394641144" className="font-semibold text-brand">
            03 9464 1144
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border border-border bg-card p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <h2 className="text-2xl">Send an enquiry</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us a little about what you need and we will respond during business hours.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required />
        <Field id="email" label="Email" type="email" required />
        <Field id="phone" label="Phone" type="tel" />
        <div className="flex flex-col gap-2">
          <label htmlFor="service" className="text-sm font-semibold">
            Service of interest
          </label>
          <select
            id="service"
            name="service"
            className="rounded-lg border border-input bg-background px-4 py-3 text-sm"
            defaultValue=""
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="rounded-lg border border-input bg-background px-4 py-3 text-sm"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-surface"
      >
        Submit enquiry
      </button>
      <p className="mt-4 text-xs text-muted-foreground">
        Submitting this form does not create a client relationship. Information provided is general
        in nature and does not constitute personal advice.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="rounded-lg border border-input bg-background px-4 py-3 text-sm"
      />
    </div>
  );
}
