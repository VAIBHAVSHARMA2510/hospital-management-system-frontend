import { useNavigate } from "react-router-dom";
import AppointmentHeader from "../../../components/admin/appointments/AppointmentHeader";
import AppointmentStats from "../../../components/admin/appointments/AppointmentStats";
import AppointmentToolbar from "../../../components/admin/appointments/AppointmentToolbar";
import AppointmentTable from "../../../components/admin/appointments/AppointmentTable";

import { useAppointments } from "../../../context/AppointmentContext";
import type { Appointment } from "../../../types/appointment";

export default function AppointmentList() {
  const navigate = useNavigate();

  const { appointments } = useAppointments();

  const handleView = (appointment: Appointment) => {
    navigate(`/admin/appointments/${appointment.id}`);
  };

  const handleEdit = (appointment: Appointment) => {
    navigate(`/admin/appointments/${appointment.id}/edit`);
  };

  const handleDelete = (appointment: Appointment) => {
    const confirmed = window.confirm(
      `Delete appointment of ${appointment.patientName}?`
    );

    if (!confirmed) return;

    // 🔌 Backend API Required
    // DELETE /appointments/{id}

    alert("Delete API will be connected later.");
  };

  return (
    <div className="space-y-6">

      <AppointmentHeader />

      <AppointmentStats />

      <AppointmentToolbar />

      <AppointmentTable
        appointments={appointments}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}