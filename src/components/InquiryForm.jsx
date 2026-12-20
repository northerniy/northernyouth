"use client";
import { useState } from "react";

const inputClass = "w-full p-3 border rounded-lg font-raleway";

/**
 * Generic form that POSTs its fields as JSON to /api/contact.
 *
 * fields: [{ name, label, type: "text"|"email"|"textarea"|"select", required, options }]
 * formType: "contact" | "volunteer" | "partner" (tells the API which email to send)
 */
export default function InquiryForm({ formType, fields, submitLabel }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, ...data }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {fields.map((field) => {
        const common = {
          id: `${formType}-${field.name}`,
          name: field.name,
          required: field.required,
          className: inputClass,
        };
        return (
          <div key={field.name}>
            <label htmlFor={common.id} className="sr-only">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea {...common} placeholder={field.label} rows={4} maxLength={5000} />
            ) : field.type === "select" ? (
              <select {...common} defaultValue="">
                <option value="" disabled>
                  {field.label}
                </option>
                {field.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input {...common} type={field.type} placeholder={field.label} maxLength={200} />
            )}
          </div>
        );
      })}

      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-brand-gold text-white py-3 rounded-lg font-raleway hover:bg-brand-gold-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : submitLabel}
      </button>

      <div aria-live="polite">
        {status === "sent" && (
          <p className="text-green-700 font-raleway text-sm">
            Thank you! Your message has been sent. We&apos;ll get back to you soon.
          </p>
        )}
        {status === "error" && <p className="text-red-700 font-raleway text-sm">{error}</p>}
      </div>
    </form>
  );
}
