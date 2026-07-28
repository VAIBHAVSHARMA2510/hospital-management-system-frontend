// d:/frontend/src/components/admin/doctors/DoctorTable.tsx
import type { Doctor } from "../../../types/doctor";
import DoctorRow from "./DoctorRow";

type DoctorTableProps = {
  doctors: Doctor[];
  onView: (doc: Doctor) => void;    // eye icon
  onEdit: (doc: Doctor) => void;    // pen icon
  onDelete: (doc: Doctor) => void;
};

export default function DoctorTable({
  doctors,
  onView,
  onEdit,
  onDelete,
}: DoctorTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="min-w-full">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Department</th>
            <th className="p-3 text-left">Specialization</th>
            <th className="p-3 text-left">Experience</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor) => (
            <DoctorRow
              key={doctor.id}
              doctor={doctor}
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