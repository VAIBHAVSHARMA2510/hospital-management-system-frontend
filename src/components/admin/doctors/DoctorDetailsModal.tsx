import type { Doctor } from "../../../types/doctor";

interface DoctorDetailsModalProps {
  doctor: Doctor | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DoctorDetailsModal({
  doctor,
  isOpen,
  onClose,
}: DoctorDetailsModalProps) {
  if (!isOpen || !doctor) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

        <div className="mb-4 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            Doctor Details
          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>

        </div>

        <div className="space-y-3">

          <p>
            <strong>Name:</strong> {doctor.name}
          </p>

          <p>
            <strong>Email:</strong> {doctor.email}
          </p>

          <p>
            <strong>Phone:</strong> {doctor.phone}
          </p>

          <p>
            <strong>Department:</strong> {doctor.department}
          </p>

          <p>
            <strong>Specialization:</strong> {doctor.specialization}
          </p>

          <p>
            <strong>Experience:</strong> {doctor.experience} Years
          </p>

          <p>
            <strong>Status:</strong> {doctor.status}
          </p>

        </div>

        <div className="mt-6 flex justify-end">

          <button
            onClick={onClose}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}