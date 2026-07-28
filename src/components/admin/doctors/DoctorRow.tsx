// d:/frontend/src/components/admin/doctors/DoctorRow.tsx
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Doctor } from "../../../types/doctor";

interface DoctorRowProps {
  doctor: Doctor;
  onView: (doctor: Doctor) => void;
  onEdit: (doctor: Doctor) => void;
  onDelete: (doctor: Doctor) => void;
}

export default function DoctorRow({
  doctor,
  onView,
  onEdit,
  onDelete,
}: DoctorRowProps) {
  return (
    <tr className="border-b hover:bg-gray-50">
      {/* Name */}
      <td className="px-4 py-3">{doctor.name}</td>

      {/* Department */}
      <td className="px-4 py-3">{doctor.department}</td>

      {/* Specialization */}
      <td className="px-4 py-3">{doctor.specialization}</td>

      {/* Experience */}
      <td className="px-4 py-3">{doctor.experience} Years</td>

      {/* Status badge */}
      <td className="px-4 py-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            doctor.status === "Available"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {doctor.status}
        </span>
      </td>

      {/* Action buttons */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-center gap-2">
          {/* View – eye icon */}
          <button
            onClick={() => onView(doctor)}
            className="rounded p-2 hover:bg-blue-100"
            aria-label="View doctor details"
            title="View"
          >
            <Eye size={18} />
          </button>

          {/* Edit – bright yellow pencil icon */}
          <button
            onClick={() => onEdit(doctor)}
            className="rounded p-2 hover:bg-yellow-100"
            aria-label="Edit doctor"
            title="Edit"
          >
            <Pencil size={18} className="text-yellow-600" />
          </button>

          {/* Delete – red trash can */}
          <button
            onClick={() => onDelete(doctor)}
            className="rounded p-2 hover:bg-red-100"
            aria-label="Delete doctor"
            title="Delete"
          >
            <Trash2 size={18} className="text-red-600" />
          </button>
        </div>
      </td>
    </tr>
  );
}