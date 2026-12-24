import { formatCoursePrice } from "@/lib/courses";
import type { Payment } from "@/types/payment";

export function getPaymentReceiptDetails(
  payment: Payment,
  studentName?: string,
) {
  if (payment.status !== "paid") {
    throw new Error("Only paid payments have receipts.");
  }

  const student = payment.student_name || studentName;

  return [
    ["Transaction ID", payment.transaction_id],
    ["Course", payment.course_title],
    ...(student ? [["Student", student]] : []),
    ["Amount paid", formatCoursePrice(payment.amount)],
    ["Payment method", payment.payment_method || "Unavailable"],
    [
      "Transaction date",
      new Date(payment.created_at).toLocaleDateString("en-GB", {
        timeZone: "Asia/Dhaka",
      }),
    ],
  ];
}

export async function downloadPaymentReceipt(
  payment: Payment,
  studentName?: string,
) {
  const details = getPaymentReceiptDetails(payment, studentName);
  const { default: html2pdf } = await import("html2pdf.js");
  const receipt = document.createElement("div");
  receipt.style.cssText =
    "background: #fff; color: #172033; font: 16px/1.5 Arial, sans-serif; overflow-wrap: anywhere; padding-bottom: 24px;";

  const heading = document.createElement("h1");
  heading.style.cssText =
    "font-size: 26px; font-weight: bold; padding-bottom: 12px; border-bottom: 1px solid #d7dce2;";
  heading.textContent = "Shikhon payment receipt";
  receipt.append(heading);

  for (const [label, value] of details) {
    const row = document.createElement("p");
    row.style.marginTop = "12px";
    const title = document.createElement("strong");
    title.textContent = `${label}: `;
    row.append(title, value);
    receipt.append(row);
  }

  const reference = payment.transaction_id.replace(/[^a-zA-Z0-9_-]/g, "_");
  await html2pdf()
    .set({
      filename: `shikhon-receipt-${reference}.pdf`,
      margin: 16,
      html2canvas: { scale: 2, logging: false },
      jsPDF: { unit: "mm", format: "a4" },
    })
    .from(receipt)
    .save();
}
