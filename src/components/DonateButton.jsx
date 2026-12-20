"use client";
import { useEffect, useState } from "react";
import { MPESA } from "@/lib/site";

// A "Donate Now" button that opens the M-Pesa donation instructions.
export default function DonateButton({ className, children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donate-title"
            className="bg-white text-gray-800 p-8 rounded-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3
                id="donate-title"
                className="text-xl font-bold font-montserrat text-brand-purple"
              >
                Donate via M-Pesa
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <i className="fas fa-xmark text-xl" aria-hidden="true"></i>
              </button>
            </div>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-raleway text-sm mb-2">Paybill Number:</p>
                <p className="font-montserrat text-lg font-bold">{MPESA.paybill}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-raleway text-sm mb-2">Account Number:</p>
                <p className="font-montserrat text-lg font-bold">{MPESA.account}</p>
              </div>
              <div className="mt-6">
                <p className="font-raleway text-sm text-gray-600">Steps to donate:</p>
                <ol className="list-decimal list-inside space-y-2 mt-2 font-raleway text-sm text-gray-600">
                  <li>Go to M-Pesa on your phone</li>
                  <li>Select Pay Bill</li>
                  <li>Enter Business Number: {MPESA.paybill}</li>
                  <li>Enter Account Number: {MPESA.account}</li>
                  <li>Enter Amount</li>
                  <li>Enter your M-Pesa PIN</li>
                  <li>Confirm the transaction</li>
                </ol>
              </div>
              <p className="text-sm text-gray-500 italic mt-2">
                For any inquiries about charges, dial *234#
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full bg-brand-purple text-white py-3 rounded-lg font-raleway hover:bg-brand-purple-dark mt-6"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
