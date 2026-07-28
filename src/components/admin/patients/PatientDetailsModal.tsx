import { X } from "lucide-react";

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
  patient: Patient | null;
  onClose: () => void;
}

export default function PatientDetailsModal({
  patient,
  onClose,
}: Props) {
  if (!patient) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            Patient Details
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <Info label="Patient ID" value={patient.id} />

          <Info label="Name" value={patient.name} />

          <Info label="Age" value={patient.age} />

          <Info label="Gender" value={patient.gender} />

          <Info label="Phone" value={patient.phone} />

          <Info label="Doctor" value={patient.doctor} />

          <Info
            label="Department"
            value={patient.department}
          />

          <Info label="Status" value={patient.status} />

        </div>

      </div>

    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div>

      <p className="text-sm text-slate-500">
        {label}
      </p>

      <h3 className="mt-1 text-lg font-semibold">
        {value}
      </h3>

    </div>
  );
}