import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Appointment } from "../../../types/appointment";

interface AppointmentRowProps {
  appointment: Appointment;
  onView: (appointment: Appointment) => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointment: Appointment) => void;
}

export default function AppointmentRow({
  appointment,
  onView,
  onEdit,
  onDelete,
}: AppointmentRowProps) {
  return (
    <tr className="border-b hover:bg-gray-50">

      {/* Patient */}

      <td className="px-4 py-3">
        <div>

          <p className="font-medium">
            {appointment.patientName}
          </p>

          <p className="text-sm text-slate-500">
            {appointment.patientId}
          </p>

        </div>
      </td>

      {/* Doctor */}

      <td className="px-4 py-3">
        {appointment.doctorName}
      </td>

      {/* Department */}

      <td className="px-4 py-3">
        {appointment.department}
      </td>

      {/* Date */}

      <td className="px-4 py-3">
        {appointment.appointmentDate}
      </td>

      {/* Time */}

      <td className="px-4 py-3">
        {appointment.appointmentTime}
      </td>

      {/* Status */}

      <td className="px-4 py-3">

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            appointment.status === "Scheduled"
              ? "bg-yellow-100 text-yellow-700"
              : appointment.status === "Completed"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {appointment.status}
        </span>

      </td>

      {/* Actions */}

      <td className="px-4 py-3">

        <div className="flex items-center justify-center gap-2">

          <button
            onClick={() => onView(appointment)}
            className="rounded p-2 hover:bg-blue-100"
            title="View"
          >
            <Eye size={18} />
          </button>

          <button
            onClick={() => onEdit(appointment)}
            className="rounded p-2 hover:bg-yellow-100"
            title="Edit"
          >
            <Pencil
              size={18}
              className="text-yellow-600"
            />
          </button>

          <button
            onClick={() => onDelete(appointment)}
            className="rounded p-2 hover:bg-red-100"
            title="Delete"
          >
            <Trash2
              size={18}
              className="text-red-600"
            />
          </button>

        </div>

      </td>

    </tr>
  );
}