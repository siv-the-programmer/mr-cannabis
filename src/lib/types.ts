export type MemberStatus = "Pending" | "Under Review" | "Approved" | "Rejected" | "Suspended";
export type EnquiryStatus = "New" | "Reviewing" | "Responded" | "Closed";

export interface Member {
  id: string;
  memberId: string | null; // internal demo ID, generated on approval
  membershipNumber: string | null;
  applicationRef: string;
  firstName: string; lastName: string;
  email: string; username: string;
  phone: string; dob: string; city: string;
  passwordDemo: string; // DEMO ONLY — fictional, never a real credential
  status: MemberStatus;
  planId: string;
  applicationDate: string; approvedDate?: string; joinDate?: string;
  rejectionReason?: string;
  additionalInfo?: string;
  adminNote?: string;
  internalNotes: { date: string; text: string; author: string }[];
  timeline: { date: string; text: string }[];
  avatarHue: number;
}
export interface EnquiryItem { name: string; price: number; qty: number; }
export interface Enquiry {
  id: string; ref: string;
  memberDbId: string; customerName: string;
  membershipNumber: string | null; memberId: string | null;
  phone: string; email: string;
  date: string; items: EnquiryItem[]; note: string;
  status: EnquiryStatus; adminNotes: { date: string; text: string }[];
  source: "Demo portal enquiry (recorded locally before WhatsApp handoff)";
}
export interface AppNotification {
  id: string; memberDbId: string | null; // null = announcement to all
  title: string; body: string; type: string; date: string; read: boolean;
}
export interface Plan {
  id: string; name: string; description: string;
  benefits: string[]; displayPrice: string; enabled: boolean; featured?: boolean;
}
export interface StaffMember { id: string; name: string; email: string; role: string; enabled: boolean; }
export interface Communication {
  id: string; customer: string; type: string; date: string; reference: string; notes: string; status: string;
}
export interface CatalogueItem {
  id: string; name: string; price: number; category: string;
  composition: string[]; extras: string[];
  description: string; badge?: string; featured?: boolean; hue: number;
}
export interface Settings {
  businessName: string;
  whatsappDisplay: string; whatsappIntl: string;
  contactEmail: string; announcement: string; announcementEnabled: boolean;
  footerText: string; minimumAge: number;
  promotionEnabled: boolean; promotionText: string;
}
export interface Session { memberDbId: string | null; role: "member" | "admin"; }
export interface DB {
  members: Member[]; enquiries: Enquiry[]; notifications: AppNotification[];
  plans: Plan[]; staff: StaffMember[]; communications: Communication[];
  catalogue: CatalogueItem[]; settings: Settings; session: Session | null;
  nextMembershipSeq: number; nextEnquirySeq: number;
}
