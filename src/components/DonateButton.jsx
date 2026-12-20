"use client";
import { useEffect, useRef, useState } from "react";
import { MPESA } from "@/lib/site";

function CopyField({ label, value }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context): the number stays visible to type.
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="font-raleway text-xs uppercase tracking-wider text-gray-500 mb-1">{label}</p>
      <div className="flex items-center justify-between gap-2">
        <p className="font-montserrat text-2xl font-bold text-brand-purple tracking-wide">{value}</p>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-raleway transition-colors ${
            copied
              ? "bg-green-600 text-white"
              : "bg-brand-gold/15 text-brand-gold-dark hover:bg-brand-gold hover:text-white"
          }`}
        >
          <i className={`fas ${copied ? "fa-check" : "fa-copy"} mr-1`} aria-hidden="true"></i>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

const STEPS = [
  <>Open <strong>M-Pesa</strong> on your phone</>,
  <>Select <strong>Lipa na M-Pesa → Pay Bill</strong></>,
  <>Business number: <strong>{MPESA.paybill}</strong></>,
  <>Account number: <strong>{MPESA.account}</strong></>,
  <>Enter the <strong>amount</strong> you wish to give</>,
  <>Enter your <strong>PIN</strong> and confirm</>,
];

// A "Donate Now" button that opens the M-Pesa donation instructions.
export default function DonateButton({ className, children }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donate-title"
            className="w-full max-w-lg max-h-[92svh] overflow-y-auto rounded-2xl bg-white text-gray-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-brand-purple text-white px-6 pt-6 pb-5 rounded-t-2xl">
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 h-9 w-9 rounded-full text-white/80 hover:text-white hover:bg-white/10"
                aria-label="Close"
              >
                <i className="fas fa-xmark text-xl" aria-hidden="true"></i>
              </button>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold">
                  <i className="fas fa-heart text-lg" aria-hidden="true"></i>
                </span>
                <div>
                  <h3 id="donate-title" className="font-montserrat text-xl font-bold">
                    Donate via M-Pesa
                  </h3>
                  <p className="font-raleway text-sm text-white/80">
                    Every shilling supports youth in Moyale. Thank you!
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <CopyField label="Paybill Number" value={MPESA.paybill} />
                <CopyField label="Account Number" value={MPESA.account} />
              </div>

              <div>
                <h4 className="font-montserrat font-bold text-gray-900 mb-3">How to donate</h4>
                <ol className="space-y-3">
                  {STEPS.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 font-raleway text-sm text-gray-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gold text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="flex items-center gap-2 rounded-lg bg-brand-light px-4 py-3 font-raleway text-sm text-gray-600">
                <i className="fas fa-circle-info text-brand-purple" aria-hidden="true"></i>
                For inquiries about charges, dial <strong>*234#</strong>
              </p>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-lg border border-gray-300 py-3 font-raleway text-gray-700 hover:bg-gray-50"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
