import type { ReactNode } from "react";

import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  formatCurrency,
  formatDisplayDate,
  getMaterialLineTotal,
  MaterialRow,
  QuotationFormState,
  termsAndConditions,
} from "@/lib/quotation";

export type QuotationSheetProps = {
  quotationNumber: string;
  headerImageUrl?: string;
  customer: Pick<
    QuotationFormState,
    | "customerName"
    | "address"
    | "contactNumber"
    | "emailAddress"
    | "date"
    | "installationType"
    | "roofType"
    | "monthlyElectricBill"
    | "estimatedConsumption"
    | "notes"
  >;
  materials: MaterialRow[];
};

export function QuotationSheet({
  quotationNumber,
  headerImageUrl,
  customer,
  materials,
}: QuotationSheetProps) {
  const headerSrc = headerImageUrl ?? "/mksz-header.png";
  const itemsTotal = materials.reduce(
    (acc, item) => acc + getMaterialLineTotal(item),
    0
  );

  return (
    <Card className="pdf-safe overflow-hidden border-slate-200 bg-slate-50 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.45)] print:bg-white print:shadow-none">
      <div className="overflow-hidden bg-white">
        <img
          src={headerSrc}
          alt="MKSZ Solar Solutions header"
          className="block h-[90px] w-full object-cover"
        />
      </div>

      <div className="mx-7 mt-0 flex h-1 overflow-hidden rounded-sm">
        <span className="flex-[3] bg-blue-600" />
        <span className="flex-1 bg-emerald-600" />
        <span className="flex-1 bg-amber-500" />
      </div>

      <div className="px-7 pb-5 pt-4">
        <div className="mb-3 flex gap-3">
          <div className="flex flex-[1.2] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Quotation No.
              </p>
              <p className="text-sm font-semibold text-slate-900">{quotationNumber}</p>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Date Issued
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {formatDisplayDate(customer.date)}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-3 grid gap-3 md:grid-cols-2">
          <InfoBox title="Customer Information">
            <InfoRow label="Customer Name" value={customer.customerName} />
            <InfoRow label="Address" value={customer.address} />
            <InfoRow label="Contact Number" value={customer.contactNumber} />
            <InfoRow label="Email Address" value={customer.emailAddress} last />
          </InfoBox>

          <InfoBox title="Installation Details">
            <InfoRow label="Installation Type" value={customer.installationType} />
            <InfoRow label="Roof Type" value={customer.roofType} />
            <InfoRow label="Monthly Electric Bill" value={customer.monthlyElectricBill} />
            <InfoRow label="Est. Consumption" value={customer.estimatedConsumption} />
            <InfoRow label="Notes / Remarks" value={customer.notes} last />
          </InfoBox>
        </div>

        <SectionHeading label="Itemized Materials" />
        <div className="mb-3 overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex bg-slate-900 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
            <div className="flex-[5]">Description</div>
            <div className="flex-1 text-right">Qty</div>
            <div className="flex-[2.5] text-right">Unit Price</div>
            <div className="flex-[2.5] text-right">Amount</div>
          </div>
          {materials.map((item, index) => {
            const lineTotal = getMaterialLineTotal(item);

            return (
            <div
              key={item.id}
              className={`flex border-b border-slate-100 px-3 py-2 text-[11px] text-slate-700 ${
                index % 2 !== 0 ? "bg-slate-50" : "bg-white"
              }`}
            >
              <div className="flex-[5] font-semibold text-slate-900">{item.description || "-"}</div>
              <div className="flex-1 text-right">{item.quantity}</div>
              <div className="flex-[2.5] text-right font-mono">{formatCurrency(item.unitPrice)}</div>
              <div className="flex-[2.5] text-right font-mono font-semibold text-slate-900">
                {formatCurrency(lineTotal)}
              </div>
            </div>
            );
          })}
          <div className="flex bg-blue-100 px-3 py-2 text-[11px] text-slate-700">
            <div className="flex-[5] text-slate-500">Total</div>
            <div className="flex-1" />
            <div className="flex-[2.5]" />
            <div className="flex-[2.5] text-right font-mono font-semibold text-blue-700">
              {formatCurrency(itemsTotal)}
            </div>
          </div>
        </div>

        <div className="mb-3">
          <InfoBox title="Terms & Conditions">
            {termsAndConditions.map((term) => (
              <div key={term} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span className="text-[11px] text-slate-600">{term}</span>
              </div>
            ))}
          </InfoBox>
        </div>

        <SectionHeading label="Authorized Signatures" barClassName="bg-emerald-600" textClassName="text-emerald-600" />
        <div className="mb-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-[10px] text-slate-400">Solar Consultant — MKSZ Solar Solution</p>
            <div className="mt-7 border-t border-slate-300 pt-2">
              <p className="text-[11px] font-semibold text-slate-900">MKSZ Solar Solution</p>
              <p className="text-[10px] text-slate-500">MKSZ CEO</p>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-[10px] text-slate-400">
              Customer — Signature confirms acceptance of quotation
            </p>
            <div className="mt-7 border-t border-slate-300 pt-2">
              <p className="text-[11px] font-semibold text-slate-900">
                {customer.customerName || "Customer Name"}
              </p>
              <p className="text-[10px] text-slate-500">
                Signature &amp; Date — {formatDisplayDate(customer.date)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10px] text-slate-400">
          <p className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> Generated on {formatDisplayDate(customer.date)}
          </p>
          <p className="text-right">
            <span className="font-semibold text-blue-600">MKSZ Solar Solution</span>
            {" · "}Professional solar installation quotation
          </p>
        </div>
      </div>
    </Card>
  );
}

function SectionHeading({
  label,
  barClassName = "bg-blue-600",
  textClassName = "text-blue-600",
}: {
  label: string;
  barClassName?: string;
  textClassName?: string;
}) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span className={`h-3.5 w-1 rounded-sm ${barClassName}`} />
      <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${textClassName}`}>
        {label}
      </span>
    </div>
  );
}

function InfoBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="bg-slate-900 px-3 py-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">{title}</p>
      </div>
      <div className="space-y-2 px-3 py-2.5">{children}</div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  last,
}: {
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div className={`flex items-start justify-between gap-4 ${last ? "" : "border-b border-slate-100 pb-2"}`}>
      <span className="text-[11px] text-slate-500">{label}</span>
      <span className="max-w-[55%] text-right text-[11px] font-semibold text-slate-700">
        {value || "-"}
      </span>
    </div>
  );
}
