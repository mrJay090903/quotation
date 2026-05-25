import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import type { MaterialRow, QuotationFormState } from "@/lib/quotation";
import { formatDisplayDate, getMaterialLineTotal, termsAndConditions } from "@/lib/quotation";

// ─── Color Tokens ────────────────────────────────────────────────────────────
const C = {
  navy:        "#0d1b3e",
  navyMid:     "#1a2f5a",
  blue:        "#1a56db",
  blueMid:     "#2563eb",
  blueLight:   "#dbeafe",
  bluePale:    "#eff6ff",
  emerald:     "#059669",
  emeraldLight:"#d1fae5",
  amber:       "#d97706",
  amberLight:  "#fef3c7",
  slate50:     "#f8fafc",
  slate100:    "#f1f5f9",
  slate200:    "#e2e8f0",
  slate300:    "#cbd5e1",
  slate400:    "#94a3b8",
  slate500:    "#64748b",
  slate700:    "#334155",
  slate900:    "#0f172a",
  white:       "#ffffff",
  gold:        "#f59e0b",
  goldLight:   "#fffbeb",
};

const styles = StyleSheet.create({
  // ── Page ──────────────────────────────────────────────────────────────────
  page: {
    fontFamily: "Helvetica",
    fontSize: 8.5,
    color: C.slate900,
    backgroundColor: C.slate50,
    paddingTop: 0,
    paddingHorizontal: 0,
    paddingBottom: 0,
    lineHeight: 1.35,
  },

  // ── Page inner content wrapper ─────────────────────────────────────────────
  pageBody: {
    paddingHorizontal: 28,
    paddingBottom: 20,
  },

  // ── Hero Header ───────────────────────────────────────────────────────────
  hero: {
    position: "relative",
    marginBottom: 14,
  },
  heroImage: {
    width: "100%",
    height: 90,
    objectFit: "cover",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: C.navy,
    opacity: 0.55,
  },
  heroContent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  heroLeft: {
    flex: 1,
  },
  heroCompany: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  heroTagline: {
    fontSize: 8.5,
    color: "#93c5fd",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginTop: 3,
  },
  heroBadge: {
    backgroundColor: C.gold,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  heroBadgeText: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: C.navy,
    textTransform: "uppercase",
    letterSpacing: 2,
  },

  // ── Accent bar under hero ─────────────────────────────────────────────────
  accentBar: {
    flexDirection: "row",
    height: 4,
    marginBottom: 12,
    marginHorizontal: 28,
    borderRadius: 2,
    overflow: "hidden",
  },
  accentBlue: {
    flex: 3,
    backgroundColor: C.blue,
  },
  accentEmerald: {
    flex: 1,
    backgroundColor: C.emerald,
  },
  accentAmber: {
    flex: 1,
    backgroundColor: C.amber,
  },

  // ── Meta strip ────────────────────────────────────────────────────────────
  metaStrip: {
    flexDirection: "row",
    marginBottom: 12,
    marginHorizontal: 28,
    gap: 10,
  },
  metaCard: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  metaTexts: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: C.slate400,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  metaValue: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: C.slate900,
    marginTop: 1,
  },

  // ── Section headings ──────────────────────────────────────────────────────
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },
  sectionBar: {
    width: 3,
    height: 14,
    borderRadius: 2,
    backgroundColor: C.blue,
  },
  sectionLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.blue,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },

  // ── Two-column info grid ──────────────────────────────────────────────────
  infoGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  infoBox: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
    overflow: "hidden",
  },
  infoBoxHeader: {
    backgroundColor: C.navy,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  infoBoxHeaderText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  infoBoxBody: {
    padding: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: C.slate100,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoKey: {
    fontSize: 8,
    color: C.slate500,
    maxWidth: "45%",
  },
  infoVal: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.slate700,
    textAlign: "right",
    maxWidth: "55%",
  },

  // ── Table ─────────────────────────────────────────────────────────────────
  table: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
    overflow: "hidden",
    marginBottom: 12,
  },
  tableHead: {
    flexDirection: "row",
    backgroundColor: C.navy,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  tableHeadCell: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  tableRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: C.slate100,
  },
  tableRowAlt: {
    backgroundColor: C.slate50,
  },
  tableCell: {
    fontSize: 8.5,
    color: C.slate700,
  },
  tableCellBold: {
    fontFamily: "Helvetica-Bold",
    color: C.slate900,
  },
  tableCellRight: {
    textAlign: "right",
  },
  tableCellMono: {
    fontFamily: "Courier",
  },

  // ── Bottom section (terms + summary) ─────────────────────────────────────
  bottomRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  termsBox: {
    flex: 1.4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
    overflow: "hidden",
  },
  termsBody: {
    padding: 10,
    gap: 4,
  },
  termItem: {
    flexDirection: "row",
    gap: 5,
    alignItems: "flex-start",
    marginBottom: 3,
  },
  termBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.blue,
    marginTop: 3,
  },
  termText: {
    flex: 1,
    fontSize: 8,
    color: C.slate500,
    lineHeight: 1.5,
  },

  summaryBox: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
  },
  summaryHeader: {
    backgroundColor: C.navy,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  summaryHeaderText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.white,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  summaryBody: {
    padding: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    borderBottomWidth: 1,
    borderBottomColor: C.slate100,
  },
  summaryKey: {
    fontSize: 8,
    color: C.slate500,
  },
  summaryVal: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: C.slate700,
  },
  grandTotalCard: {
    marginTop: 8,
    borderRadius: 6,
    backgroundColor: C.navy,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  grandTotalLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#93c5fd",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  grandTotalValue: {
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    color: C.gold,
  },

  // ── Signatures ────────────────────────────────────────────────────────────
  sigRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  sigBlock: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.slate200,
    backgroundColor: C.white,
    padding: 10,
  },
  sigLine: {
    marginTop: 28,
    borderTopWidth: 1,
    borderTopColor: C.slate300,
    paddingTop: 5,
  },
  sigName: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: C.slate900,
  },
  sigTitle: {
    fontSize: 7.5,
    color: C.slate500,
    marginTop: 1,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    marginHorizontal: 28,
    borderTopWidth: 1,
    borderTopColor: C.slate200,
    paddingTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLeft: {
    fontSize: 7.5,
    color: C.slate400,
  },
  footerRight: {
    fontSize: 7.5,
    color: C.slate400,
    textAlign: "right",
  },
  footerBrand: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: C.blue,
  },

  // ── Warranty pill ─────────────────────────────────────────────────────────
  warrantyRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
    flexWrap: "wrap",
  },
  warrantyPill: {
    backgroundColor: C.emeraldLight,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  warrantyDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: C.emerald,
  },
  warrantyText: {
    fontSize: 7.5,
    color: "#065f46",
    fontFamily: "Helvetica-Bold",
  },
});

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = new Intl.NumberFormat("en-PH", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const currency = (v: number) => `PHP ${fmt.format(v)}`;

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionHeading({ label, color = C.blue }: { label: string; color?: string }) {
  return (
    <View style={styles.sectionHeading}>
      <View style={[styles.sectionBar, { backgroundColor: color }]} />
      <Text style={[styles.sectionLabel, { color }]}>{label}</Text>
    </View>
  );
}

function InfoBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.infoBox}>
      <View style={styles.infoBoxHeader}>
        <Text style={styles.infoBoxHeaderText}>{title}</Text>
      </View>
      <View style={styles.infoBoxBody}>{children}</View>
    </View>
  );
}

function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={last ? [styles.infoRow, styles.infoRowLast] : styles.infoRow}>
      <Text style={styles.infoKey}>{label}</Text>
      <Text style={styles.infoVal}>{value || "—"}</Text>
    </View>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────
export type QuotationDocumentProps = {
  quotationNumber: string;
  form: QuotationFormState;
  materials: MaterialRow[];
  headerImageUrl: string;
};

export function QuotationDocument({
  quotationNumber,
  form,
  materials,
  headerImageUrl,
}: QuotationDocumentProps) {
  const itemsTotal = materials.reduce(
    (acc, m) => acc + getMaterialLineTotal(m),
    0
  );

  return (
    <Document>
      <Page size="LETTER" style={styles.page} wrap={false}>

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <View style={styles.hero}>
          <Image style={styles.heroImage} src={headerImageUrl} />
        
        </View>

        {/* ── Accent bar ───────────────────────────────────────────────────── */}
        <View style={styles.accentBar}>
          <View style={styles.accentBlue} />
          <View style={styles.accentEmerald} />
          <View style={styles.accentAmber} />
        </View>

        <View style={styles.pageBody}>

          {/* ── Meta strip ─────────────────────────────────────────────────── */}
          <View style={styles.metaStrip}>
            <View style={[styles.metaCard, { flex: 1.2 }]}>
              <View style={[styles.metaDot, { backgroundColor: C.blue }]} />
              <View style={styles.metaTexts}>
                <Text style={styles.metaLabel}>Quotation No.</Text>
                <Text style={styles.metaValue}>{quotationNumber}</Text>
              </View>
            </View>
            <View style={[styles.metaCard, { flex: 1 }]}>
              <View style={[styles.metaDot, { backgroundColor: C.emerald }]} />
              <View style={styles.metaTexts}>
                <Text style={styles.metaLabel}>Date Issued</Text>
                <Text style={styles.metaValue}>{formatDisplayDate(form.date)}</Text>
              </View>
            </View>
          </View>

          {/* ── Customer + Installation ─────────────────────────────────────── */}
          <View style={styles.infoGrid}>
            <InfoBox title="Customer Information">
              <InfoRow label="Customer Name"   value={form.customerName} />
              <InfoRow label="Address"         value={form.address} />
              <InfoRow label="Contact Number"  value={form.contactNumber} />
              <InfoRow label="Email Address"   value={form.emailAddress} last />
            </InfoBox>
            <InfoBox title="Installation Details">
              <InfoRow label="Installation Type"    value={form.installationType} />
              <InfoRow label="Roof Type"             value={form.roofType} />
              <InfoRow label="Monthly Electric Bill" value={form.monthlyElectricBill} />
              <InfoRow label="Est. Consumption"      value={form.estimatedConsumption} />
              <InfoRow label="Notes / Remarks"       value={form.notes} last />
            </InfoBox>
          </View>

          {/* ── Itemized Materials ──────────────────────────────────────────── */}
          <SectionHeading label="Itemized Materials" />
          <View style={styles.table}>
            <View style={styles.tableHead}>
              <Text style={[styles.tableHeadCell, { flex: 5 }]}>Description</Text>
              <Text style={[styles.tableHeadCell, styles.tableCellRight, { flex: 1 }]}>Qty</Text>
              <Text style={[styles.tableHeadCell, styles.tableCellRight, { flex: 2.5 }]}>Unit Price</Text>
              <Text style={[styles.tableHeadCell, styles.tableCellRight, { flex: 2.5 }]}>Amount</Text>
            </View>
            {materials.map((item, i) => {
              const lineTotal = getMaterialLineTotal(item);
              const rowStyle = {
                ...styles.tableRow,
                ...(i % 2 !== 0 ? styles.tableRowAlt : {}),
                ...(i === materials.length - 1 ? { borderBottomWidth: 0 } : {}),
              };

              return (
                <View key={item.id} style={rowStyle}>
                  <Text style={[styles.tableCell, styles.tableCellBold, { flex: 5 }]}>
                    {item.description || "—"}
                  </Text>
                  <Text style={[styles.tableCell, styles.tableCellRight, { flex: 1 }]}>
                    {item.quantity}
                  </Text>
                  <Text
                    style={[styles.tableCell, styles.tableCellRight, styles.tableCellMono, { flex: 2.5 }]}
                  >
                    {currency(item.unitPrice)}
                  </Text>
                  <Text
                    style={[styles.tableCell, styles.tableCellRight, styles.tableCellMono, styles.tableCellBold, { flex: 2.5 }]}
                  >
                    {currency(lineTotal)}
                  </Text>
                </View>
              );
            })}
            {/* Total row */}
            <View
              style={[
                styles.tableRow,
                { backgroundColor: C.blueLight, borderBottomWidth: 0 },
              ]}
            >
              <Text style={[styles.tableCell, { flex: 5, color: C.slate500 }]}>Total</Text>
              <Text style={[styles.tableCell, { flex: 1 }]} />
              <Text style={[styles.tableCell, { flex: 2.5 }]} />
              <Text
                style={[
                  styles.tableCell,
                  styles.tableCellRight,
                  styles.tableCellMono,
                  styles.tableCellBold,
                  { flex: 2.5, color: C.blue },
                ]}
              >
                {currency(itemsTotal)}
              </Text>
            </View>
          </View>

          {/* ── Terms ─────────────────────────────────────────────────────── */}
          <View style={styles.bottomRow}>
            {/* Terms */}
            <View style={styles.termsBox}>
              <View style={styles.infoBoxHeader}>
                <Text style={styles.infoBoxHeaderText}>Terms &amp; Conditions</Text>
              </View>
              <View style={styles.termsBody}>
                {termsAndConditions.map((term) => (
                  <View key={term} style={styles.termItem}>
                    <View style={styles.termBullet} />
                    <Text style={styles.termText}>{term}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* ── Signatures ──────────────────────────────────────────────────── */}
          <SectionHeading label="Authorized Signatures" color={C.emerald} />
          <View style={styles.sigRow}>
            <View style={styles.sigBlock}>
              <Text style={{ fontSize: 7.5, color: C.slate400, marginBottom: 4 }}>
                Solar Consultant — MKSZ Solar Solution
              </Text>
              <View style={styles.sigLine}>
                <Text style={styles.sigName}>MKSZ Solar Solution</Text>
                <Text style={styles.sigTitle}>MKSZ CEO</Text>
              </View>
            </View>
            <View style={styles.sigBlock}>
              <Text style={{ fontSize: 7.5, color: C.slate400, marginBottom: 4 }}>
                Customer — Signature confirms acceptance of quotation
              </Text>
              <View style={styles.sigLine}>
                <Text style={styles.sigName}>{form.customerName || "Customer Name"}</Text>
                <Text style={styles.sigTitle}>
                  Signature &amp; Date — {formatDisplayDate(form.date)}
                </Text>
              </View>
            </View>
          </View>

        </View>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <View style={styles.footer}>
          <Text style={styles.footerLeft}>
            Generated on {formatDisplayDate(form.date)} · Quotation No. {quotationNumber}
          </Text>
         
        </View>

      </Page>
    </Document>
  );
}