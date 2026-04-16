export interface Prescription {
  id: number;
  customerId: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderId?: number;
  orderNumber?: string;
  imageUrl: string;
  status: PrescriptionStatus;
  doctorName: string;
  patientName: string;
  notes: string;
  reviewedBy?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export type PrescriptionStatus =
  | 'Pending'
  | 'Approved'
  | 'Rejected'
  | 'Expired';

export const PRESCRIPTION_STATUS_OPTIONS: PrescriptionStatus[] = [
  'Pending',
  'Approved',
  'Rejected',
  'Expired',
];

export const PRESCRIPTION_STATUS_COLORS: Record<PrescriptionStatus, string> = {
  Pending: 'warn',
  Approved: 'primary',
  Rejected: 'warn',
  Expired: '',
};