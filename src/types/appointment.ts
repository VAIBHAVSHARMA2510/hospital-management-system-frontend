export interface Appointment {
  id: string;

  patientId: string;
  patientName: string;

  doctorId: string;
  doctorName: string;

  department: string;

  appointmentDate: string;
  appointmentTime: string;

  consultationType: "OPD" | "Follow-up" | "Emergency";

  status: "Scheduled" | "Completed" | "Cancelled";

  notes?: string;
}