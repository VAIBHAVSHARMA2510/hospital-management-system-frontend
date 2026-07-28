import { useState } from "react";
import { patients } from "../../../data/patients";
import PatientRow from "./PatientRow";
import PatientDetailsModal from "./PatientDetailsModal";
import Pagination from "./Pagination";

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
  search: string;
  department: string;
  status: string;
}

export default function PatientTable({
  search,
  department,
  status,
}: Props) {
  const [selectedPatient, setSelectedPatient] =
    useState<Patient | null>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 5;

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.id.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" ||
      patient.department === department;

    const matchesStatus =
      status === "All" ||
      patient.status === status;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesStatus
    );
  });

  const totalPages = Math.ceil(filteredPatients.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentPatients = filteredPatients.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">

            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-4 text-left">ID</th>
                <th className="px-6 py-4 text-left">Patient</th>
                <th className="px-6 py-4 text-left">Age</th>
                <th className="px-6 py-4 text-left">Gender</th>
                <th className="px-6 py-4 text-left">Phone</th>
                <th className="px-6 py-4 text-left">Doctor</th>
                <th className="px-6 py-4 text-left">Department</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.length > 0 ? (
                currentPatients.map((patient) => (
                  <PatientRow
                    key={patient.id}
                    patient={patient}
                    onView={setSelectedPatient}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={9}
                    className="py-10 text-center text-slate-500"
                  >
                    No patients found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages || 1}
        onPrevious={() =>
          setCurrentPage((prev) => Math.max(prev - 1, 1))
        }
        onNext={() =>
          setCurrentPage((prev) =>
            Math.min(prev + 1, totalPages || 1)
          )
        }
      />

      <PatientDetailsModal
        patient={selectedPatient}
        onClose={() => setSelectedPatient(null)}
      />
    </>
  );
}