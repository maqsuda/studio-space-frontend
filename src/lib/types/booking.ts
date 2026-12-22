export type BookingStatus =
  | "Pending"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export interface IBooking {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage?: string;
  studioLocation?: string;
  studioCategory?: string;
  hostName?: string;
  hostEmail?: string;
  userEmail: string;
  userId?: string;
  userName?: string;
  name: string;
  email: string;
  date: string;
  hours: number;
  guests: number;
  hourlyRate?: number;
  securityDeposit?: number;
  subtotal?: number;
  total?: number;
  notes?: string;
  status: BookingStatus;
  createdAt?: string;
  cancelledAt?: string;
}
