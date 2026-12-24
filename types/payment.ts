export type PaymentStatus =
  "pending" | "paid" | "failed" | "cancelled" | "expired" | "review";

export interface PaymentResult {
  status: PaymentStatus | null;
  paymentId?: string;
  amount?: string;
  gatewayUrl?: string;
  message?: string;
}

export interface Payment {
  id: string;
  course_id: string;
  course_title: string;
  transaction_id: string;
  amount: number | string;
  payment_method: string | null;
  status: PaymentStatus;
  created_at: string;
  can_retry?: boolean;
  can_resume?: boolean;
  student_name?: string;
  student_email?: string;
}
