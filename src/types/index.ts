export type BookingStatus = "Pending" | "Approved" | "Rejected" | "Cancelled" | "Completed";

export type ServiceRecord = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number;
  image: string;
  active: boolean;
};

export type CustomerRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type AppointmentRecord = {
  id: string;
  customerId: string;
  serviceId: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  message?: string | null;
  customer?: CustomerRecord;
  service?: ServiceRecord;
};
