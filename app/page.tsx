"use client";

import { useState } from "react";

import {
  Download,
  FileText,
  LayoutPanelLeft,
  Plus,
  SunMedium,
  Trash2,
  Zap,
} from "lucide-react";
import { pdf } from "@react-pdf/renderer";

import { QuotationDocument } from "@/components/pdf/quotation-document";
import { QuotationSheet } from "@/components/quotation-sheet";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Textarea } from "@/components/ui";
import {
  createMaterialRow,
  generateQuotationNumber,
  getTodayInputValue,
  getMaterialLineTotal,
  type InstallationType,
  type MaterialRow,
  type QuotationFormState,
} from "@/lib/quotation";

const installationTypes: InstallationType[] = ["On-grid", "Off-grid", "Hybrid"];

function createInitialFormState(): QuotationFormState {
  return {
    customerName: "",
    address: "",
    contactNumber: "",
    emailAddress: "",
    date: getTodayInputValue(),
    installationType: "On-grid",
    roofType: "",
    monthlyElectricBill: "",
    estimatedConsumption: "",
    notes: "",
    discount: "0",
  };
}

export default function Home() {
  const [form, setForm] = useState<QuotationFormState>(createInitialFormState);
  const [materials, setMaterials] = useState<MaterialRow[]>([
    createMaterialRow({ description: "Solar panels", quantity: 8, unitPrice: 9500 }),
    createMaterialRow({ description: "Hybrid inverter", quantity: 1, unitPrice: 42000 }),
    createMaterialRow({ description: "Mounting accessories", quantity: 1, unitPrice: 18000 }),
  ]);
  const [quotationNumber, setQuotationNumber] = useState(() => generateQuotationNumber());
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const updateForm = <K extends keyof QuotationFormState>(key: K, value: QuotationFormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const updateMaterial = <K extends keyof MaterialRow>(id: string, key: K, value: MaterialRow[K]) => {
    setMaterials((current) =>
      current.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
    );
  };

  const addMaterial = () => {
    setMaterials((current) => [...current, createMaterialRow()]);
  };

  const removeMaterial = (id: string) => {
    setMaterials((current) => (current.length === 1 ? current : current.filter((item) => item.id !== id)));
  };

  const quotationSheetProps = {
    quotationNumber,
    headerImageUrl: "/mksz-header.png",
    customer: {
      customerName: form.customerName,
      address: form.address,
      contactNumber: form.contactNumber,
      emailAddress: form.emailAddress,
      date: form.date,
      installationType: form.installationType,
      roofType: form.roofType,
      monthlyElectricBill: form.monthlyElectricBill,
      estimatedConsumption: form.estimatedConsumption,
      notes: form.notes,
    },
    materials,
  };

  const downloadPdf = async () => {
    setIsGeneratingPdf(true);

    try {
      const headerImageUrl = new URL("/mksz-header.png", window.location.origin).toString();
      const pdfDocument = (
        <QuotationDocument
          quotationNumber={quotationNumber}
          form={form}
          materials={materials}
          headerImageUrl={headerImageUrl}
        />
      );
      const blob = await pdf(pdfDocument).toBlob();
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement("a");
      link.href = url;
      link.download = `${quotationNumber}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_26%),linear-gradient(180deg,#eff6ff_0%,#f8fafc_42%,#ffffff_100%)] text-slate-950 print:bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10 print:hidden">
        <section className="overflow-hidden rounded-4xl border border-white/70 bg-slate-950 text-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.7)]">
          <div className="grid gap-8 bg-[linear-gradient(120deg,rgba(15,23,42,0.98),rgba(30,64,175,0.96)_55%,rgba(7,89,133,0.94))] px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)] lg:px-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-amber-200 backdrop-blur">
                <SunMedium className="h-4 w-4" />
                Solar quotation builder with live preview
              </div>
              <div className="max-w-3xl space-y-4">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Professional Solar Installation Quotation System
                </h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                  Create, preview, print, and download premium solar quotations without login or database setup.
                  Every change updates the quotation instantly, including the materials table totals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-slate-100">
                <StatChip icon={<FileText className="h-4 w-4" />} label="Quotation No." value={quotationNumber} />
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Quotation Actions</p>
              <div className="mt-4 space-y-3">
                <Button className="w-full" onClick={downloadPdf} disabled={isGeneratingPdf}>
                  <Download className="h-4 w-4" />
                  {isGeneratingPdf ? "Generating PDF..." : "Download PDF"}
                </Button>
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-200">
                <p className="font-medium text-amber-200">Live preview</p>
                <p className="mt-1 leading-6">
                  The right-hand quotation sheet updates in real time and is formatted for Long printing.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
                <CardDescription>Capture the client details exactly as they should appear in the quotation.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Field label="Quotation Number">
                  <Input
                    value={quotationNumber}
                    onChange={(event) => setQuotationNumber(event.target.value)}
                    placeholder="QS-2026-0001"
                  />
                </Field>
                <Field label="Customer Name">
                  <Input value={form.customerName} onChange={(event) => updateForm("customerName", event.target.value)} placeholder="Juan Dela Cruz" />
                </Field>
                <Field label="Date">
                  <Input type="date" value={form.date} onChange={(event) => updateForm("date", event.target.value)} />
                </Field>
                <Field label="Address" className="sm:col-span-2">
                  <Input value={form.address} onChange={(event) => updateForm("address", event.target.value)} placeholder="Street, barangay, city, province" />
                </Field>
                <Field label="Contact Number">
                  <Input value={form.contactNumber} onChange={(event) => updateForm("contactNumber", event.target.value)} placeholder="09xx xxx xxxx" />
                </Field>
                <Field label="Email Address">
                  <Input type="email" value={form.emailAddress} onChange={(event) => updateForm("emailAddress", event.target.value)} placeholder="name@example.com" />
                </Field>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Installation Details</CardTitle>
                <CardDescription>These details support the quotation calculation and the final customer layout.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Field label="Installation Type">
                  <select
                    value={form.installationType}
                    onChange={(event) => updateForm("installationType", event.target.value as InstallationType)}
                    className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-950 shadow-sm transition-colors focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    {installationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Roof Type">
                  <Input value={form.roofType} onChange={(event) => updateForm("roofType", event.target.value)} placeholder="Metal, tile, concrete, etc." />
                </Field>
                <Field label="Monthly Electric Bill">
                  <Input value={form.monthlyElectricBill} onChange={(event) => updateForm("monthlyElectricBill", event.target.value)} placeholder="₱ 12,000" />
                </Field>
                <Field label="Estimated Consumption">
                  <Input value={form.estimatedConsumption} onChange={(event) => updateForm("estimatedConsumption", event.target.value)} placeholder="kWh per month" />
                </Field>
                <Field label="Notes / Remarks" className="sm:col-span-2">
                  <Textarea value={form.notes} onChange={(event) => updateForm("notes", event.target.value)} placeholder="Add special instructions, site notes, or installation conditions." />
                </Field>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <CardTitle>Dynamic Materials Table</CardTitle>
                    <CardDescription>Add, remove, and edit material rows with live total updates.</CardDescription>
                  </div>
                  <Button variant="secondary" onClick={addMaterial}>
                    <Plus className="h-4 w-4" />
                    Add Item
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <div className="hidden grid-cols-[minmax(0,1.7fr)_minmax(90px,0.6fr)_minmax(140px,0.7fr)_minmax(140px,0.7fr)_48px] bg-slate-950 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white md:grid">
                    <span>Description</span>
                    <span className="text-right">Quantity</span>
                    <span className="text-right">Unit Price</span>
                    <span className="text-right">Total</span>
                    <span />
                  </div>
                  <div className="space-y-3 bg-slate-50/70 p-3">
                    {materials.map((item, index) => {
                      const rowTotal = getMaterialLineTotal(item);
                      const totalInputValue =
                        item.lineTotal ?? (rowTotal > 0 ? rowTotal : "");

                      return (
                        <div
                          key={item.id}
                          className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[minmax(0,1.7fr)_minmax(90px,0.6fr)_minmax(140px,0.7fr)_minmax(140px,0.7fr)_48px] md:items-center"
                        >
                          <Field label="Description">
                            <Input
                              value={item.description}
                              onChange={(event) => updateMaterial(item.id, "description", event.target.value)}
                              placeholder="Solar panel, inverter, battery, etc."
                            />
                          </Field>
                          <Field label="Qty">
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(event) => updateMaterial(item.id, "quantity", Number(event.target.value) || 0)}
                            />
                          </Field>
                          <Field label="Unit Price">
                            <Input
                              type="number"
                              min="0"
                              step="0.01"
                              value={item.unitPrice}
                              onChange={(event) => updateMaterial(item.id, "unitPrice", Number(event.target.value) || 0)}
                            />
                          </Field>
                          <Field label="Total">
                            <Input
                              type="number"
                              min="0"
                              step="0.01"
                              value={totalInputValue}
                              onChange={(event) => {
                                const nextValue = event.target.value;
                                updateMaterial(
                                  item.id,
                                  "lineTotal",
                                  nextValue === "" ? null : Number(nextValue),
                                );
                              }}
                              placeholder="Auto or manual"
                            />
                          </Field>
                          <div className="flex items-end justify-end md:pt-6">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removeMaterial(item.id)}
                              aria-label={`Remove item ${index + 1}`}
                            >
                              <Trash2 className="h-4 w-4 text-rose-600" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>

          <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle>Live Quotation Preview</CardTitle>
                    <CardDescription>Letter-ready layout that mirrors the final printed and downloaded quotation.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setIsPreviewOpen(true)}>
                    Full View
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mx-auto w-full max-w-[216mm] bg-slate-100 print:max-w-none">
                  <QuotationSheet {...quotationSheetProps} />
                </div>
              </CardContent>
            </Card>

            <Card className="print:hidden">
              <CardHeader>
                <CardTitle>Professional Delivery</CardTitle>
                <CardDescription>Designed for quick customer approval and accurate project handoff.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-7 text-slate-600">
                <div className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4">
                  <LayoutPanelLeft className="mt-0.5 h-5 w-5 text-amber-600" />
                  <p>Responsive card-based interface that works cleanly on desktop and mobile screens.</p>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-blue-50 p-4">
                  <Zap className="mt-0.5 h-5 w-5 text-blue-600" />
                  <p>Reactive calculations keep the preview and totals synchronized while typing.</p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      <section className="hidden print:block">
        <div className="mx-auto w-full max-w-[216mm] p-0">
          <QuotationSheet {...quotationSheetProps} />
        </div>
      </section>

      {isPreviewOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 print:hidden"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Live quotation full view"
            className="max-h-[92vh] w-full max-w-[980px] overflow-auto rounded-3xl bg-white p-4 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">Live Quotation Preview</p>
              <Button variant="ghost" size="sm" onClick={() => setIsPreviewOpen(false)}>
                Close
              </Button>
            </div>
            <div className="mx-auto w-full max-w-[216mm] bg-slate-100">
              <QuotationSheet {...quotationSheetProps} />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="mb-2 block">{label}</Label>
      {children}
    </div>
  );
}

function StatChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3 shadow-sm backdrop-blur">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-200">{icon}</span>
      <div>
        <p className="text-[11px] uppercase tracking-[0.25em] text-slate-300">{label}</p>
        <p className="text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}
