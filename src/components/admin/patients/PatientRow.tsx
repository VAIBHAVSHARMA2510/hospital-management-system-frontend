import { Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  doctor: string;
  department: string;
  status: string;
}

interface Props {
  patient: Patient;
  onView: (patient: Patient) => void;
}

export default function PatientRow({ patient, onView }: Props) {
  const navigate = useNavigate();

  return (
    <tr className="border-b hover:bg-slate-50">

      <td className="px-6 py-4 font-semibold">
        {patient.id}
      </td>

      <td className="px-6 py-4">
        {patient.name}
      </td>

      <td className="px-6 py-4">
        {patient.age}
      </td>

      <td className="px-6 py-4">
        {patient.gender}
      </td>

      <td className="px-6 py-4">
        {patient.phone}
      </td>

      <td className="px-6 py-4">
        {patient.doctor}
      </td>

      <td className="px-6 py-4">
        {patient.department}
      </td>

      <td className="px-6 py-4">

        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            patient.status === "Admitted"
              ? "bg-green-100 text-green-700"
              : patient.status === "Discharged"
              ? "bg-blue-100 text-blue-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {patient.status}
        </span>

      </td>

      <td className="px-6 py-4">

        <div className="flex justify-center gap-2">

          <button
            onClick={() => onView(patient)}
            className="rounded-lg bg-sky-100 p-2 hover:bg-sky-200"
          >
            <Eye size={18} className="text-sky-600" />
          </button>

          <button
            onClick={() => navigate(`/admin/patients/edit/${patient.id}`)}
            className="rounded-lg bg-yellow-100 p-2 hover:bg-yellow-200"
          >
            <Pencil size={18} className="text-yellow-600" />
          </button>

          <button className="rounded-lg bg-red-100 p-2 hover:bg-red-200">
            <Trash2 size={18} className="text-red-600" />
          </button>

        </div>

      </td>

    </tr>
  );
}