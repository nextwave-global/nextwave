"use client";

import { useState } from "react";
import { Copy, Check, CreditCard, Info } from "lucide-react";
import type { PaymentInfo } from "@/types/db";
import { formatMoney } from "@/lib/events";
import { copyText } from "@/lib/clipboard";

export function PaymentBlock({ payment }: { payment: PaymentInfo }) {
  const [copied, setCopied] = useState<string | null>(null);

  if (!payment.required) return null;

  const rows = [
    { label: "Bank", value: payment.bankName },
    { label: "Account name", value: payment.accountName },
    { label: "Account number", value: payment.accountNumber },
    {
      label: "Amount",
      value:
        payment.amount != null
          ? formatMoney(payment.amount, payment.currency)
          : null,
    },
  ].filter((r) => r.value);

  if (rows.length === 0) return null;

  const copy = async (label: string, value: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(label);
      setTimeout(() => setCopied(null), 1500);
    }
  };

  return (
    <div className="bg-[#1a1a1a] border border-[#c9a84c]/30 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <CreditCard className="w-4 h-4 text-[#c9a84c]" />
        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
          Payment details
        </h4>
      </div>

      <div className="space-y-2">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between gap-2 bg-[#0d0d0d] border border-[#333333] rounded-lg px-3 py-2.5"
          >
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-[#7a7270] font-semibold">
                {r.label}
              </p>
              <p className="text-sm text-white font-mono break-all">
                {r.value}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copy(r.label, r.value!)}
              className="p-2 text-[#7a7270] hover:text-[#c9a84c] hover:bg-[#c9a84c]/10 rounded-lg transition shrink-0"
              title={`Copy ${r.label}`}
            >
              {copied === r.label ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
      </div>

      {payment.instructions && (
        <div className="mt-3 flex gap-2 p-3 bg-[#c9a84c]/5 border border-[#c9a84c]/20 rounded-lg">
          <Info className="w-4 h-4 text-[#c9a84c] shrink-0 mt-0.5" />
          <p className="text-xs text-[#b8b0a8]">{payment.instructions}</p>
        </div>
      )}
    </div>
  );
}
