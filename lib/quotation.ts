export type InstallationType = "On-grid" | "Off-grid" | "Hybrid";

export type MaterialRow = {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal?: number | null;
};

export type QuotationFormState = {
  customerName: string;
  address: string;
  contactNumber: string;
  emailAddress: string;
  date: string;
  installationType: InstallationType;
  roofType: string;
  monthlyElectricBill: string;
  estimatedConsumption: string;
  notes: string;
  discount: string;
};

export type QuotationSummary = {
  subtotal: number;
  laborCost: number;
  installationFee: number;
  vat: number;
  discount: number;
  grandTotal: number;
};

const currencyFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
});

export const formatCurrency = (value: number) => currencyFormatter.format(value);

export const getTodayInputValue = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatDisplayDate = (value: string) => {
  if (!value) {
    return "-";
  }

  const parsedDate = new Date(`${value}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return value;
  }

  return parsedDate.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const generateQuotationNumber = (date = new Date()) => {
  return `SOL-${date.getFullYear()}-001`;
};

export const createMaterialRow = (overrides: Partial<MaterialRow> = {}): MaterialRow => ({
  id: crypto.randomUUID(),
  description: overrides.description ?? "",
  quantity: overrides.quantity ?? 1,
  unitPrice: overrides.unitPrice ?? 0,
  lineTotal: overrides.lineTotal ?? null,
});

export const getMaterialLineTotal = (item: MaterialRow) => {
  if (item.lineTotal !== null && item.lineTotal !== undefined) {
    return item.lineTotal;
  }

  return item.quantity * item.unitPrice;
};

const installationFeeMap: Record<InstallationType, number> = {
  "On-grid": 12000,
  "Off-grid": 15000,
  Hybrid: 18000,
};

const laborRateMap: Record<InstallationType, number> = {
  "On-grid": 0.12,
  "Off-grid": 0.15,
  Hybrid: 0.14,
};

const toMoney = (value: number) => Math.round(value * 100) / 100;

export const computeQuotationSummary = ({
  materials,
  installationType,
  discount,
}: {
  materials: MaterialRow[];
  installationType: InstallationType;
  discount: string;
}): QuotationSummary => {
  const subtotal = toMoney(
    materials.reduce((total, item) => total + getMaterialLineTotal(item), 0),
  );
  const laborCost = toMoney(subtotal * laborRateMap[installationType]);
  const installationFee = installationFeeMap[installationType];
  const discountValue = Math.max(0, Number(discount) || 0);
  const taxableAmount = Math.max(0, subtotal + laborCost + installationFee - discountValue);
  const vat = toMoney(taxableAmount * 0.12);
  const grandTotal = toMoney(taxableAmount + vat);

  return {
    subtotal,
    laborCost,
    installationFee,
    vat,
    discount: toMoney(Math.min(discountValue, subtotal + laborCost + installationFee)),
    grandTotal,
  };
};

export const termsAndConditions = [
  "This quotation is valid for 15 days from the date issued unless otherwise stated.",
  "Final scope and pricing may change after site inspection, engineering review, or material substitutions.",
  "Warranty coverage follows the equipment manufacturer and the agreed installation warranty terms.",
  "Battery and inverter: 3 years warranty.",
  "Solar panel: 12 years warranty.",
  "Permits, utility interconnection, and special civil works are excluded unless listed in the quotation.",
];
