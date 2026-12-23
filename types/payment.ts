export type PaymentStatus = "pending" | "paid" | "failed" | "cancelled";

export interface Payment {
  id: string;
  course_title: string;
  transaction_id: string;
  amount: number | string;
  payment_method: string | null;
  status: PaymentStatus;
  created_at: string;
}
