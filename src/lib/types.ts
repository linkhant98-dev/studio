export type UserRole = "Admin" | "Membership Officer" | "License Officer" | "Finance" | "Member";

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: UserRole;
}

export type MembershipStatus = "Review" | "Pending" | "Approved" | "Rejected" | "Revision Required";

export interface MembershipApplication {
  id: string;
  userId: string;
  name: string;
  position: string;
  association_type: string;
  association_date: Date;
  license_type: string;
  pprd_license_no: string;
  pprd_license_period: string;
  brand_name: string;
  dica_no: string;
  email: string;
  phone: string;
  address: string;
  status: MembershipStatus;
  membershipId?: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

export type PaymentStatus = "Pending" | "Paid" | "Verified" | "Rejected";
export type PaymentMethod = "AYA Pay" | "KPay" | "Slip Upload";

export interface Payment {
  id: string;
  userId: string;
  membership_id: string;
  amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  payment_slip_url?: string;
  payment_date: Date;
  verifiedBy?: string;
  verifiedAt?: Date;
}

export type LicenseStatus = "Document Requested" | "Document Received" | "Submitted to PPRD" | "Under Review" | "Approved" | "Rejected";

export interface LicenseApplication {
  id: string;
  userId: string;
  email: string;
  date: Date;
  brand_name: string;
  company_name: string;
  license_quantity: number;
  license_number?: string;
  requirement_list: string[];
  submitted_documents: { name: string; url: string; uploadedAt: Date }[];
  status: LicenseStatus;
  approvedAt?: Date;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: Date;
}
