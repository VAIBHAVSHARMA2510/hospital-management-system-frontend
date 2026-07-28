import type { Appointment } from "../../../types/appointment";
import AppointmentRow from "./AppointmentRow";

type AppointmentTableProps = {
  appointments: Appointment[];
  onView: (appointment: Appointment) => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointment: Appointment) => void;
};

export default function AppointmentTable({
  appointments,
  onView,
  onEdit,
  onDelete,
}: AppointmentTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="min-w-full">

        <thead>
          <tr className="border-b bg-gray-50">

            <th className="p-3 text-left">Patient</th>

            <th className="p-3 text-left">Doctor</th>

            <th className="p-3 text-left">Department</th>

            <th className="p-3 text-left">Date</th>

            <th className="p-3 text-left">Time</th>

            <th className="p-3 text-left">Status</th>

            <th className="p-3 text-center">Actions</th>

          </tr>
        </thead>

        <tbody>

          {appointments.map((appointment) => (
            <AppointmentRow
              key={appointment.id}
              appointment={appointment}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}

        </tbody>

      </table>
    </div>
  );
}
