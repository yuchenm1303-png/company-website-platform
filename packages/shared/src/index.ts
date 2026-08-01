export type AppointmentStatus = "pending" | "approved" | "rejected" | "cancelled" | "completed";

export interface VisitorAppointment {
  id: string;
  visitorName: string;
  mobile: string;
  hostName: string;
  visitReason: string;
  scheduledAt: string;
  status: AppointmentStatus;
}

export interface AccessGrantResult {
  provider: string;
  credentialType: "qr-code" | "id-card" | "face" | "plate";
  credentialId: string;
  validFrom: string;
  validUntil: string;
}
