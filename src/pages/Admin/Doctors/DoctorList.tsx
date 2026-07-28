import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import DoctorHeader from "../../../components/admin/doctors/DoctorHeader";
import DoctorStats from "../../../components/admin/doctors/DoctorStats";
import DoctorToolbar from "../../../components/admin/doctors/DoctorToolbar";
import DoctorTable from "../../../components/admin/doctors/DoctorTable";

import { useDoctorContext } from "../../../context/DoctorContext";

export default function DoctorList() {
  const { doctors, deleteDoctor } = useDoctorContext();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(search.toLowerCase());
      const matchesDept = department === "All" || doctor.department === department;
      const matchesStatus = status === "All" || doctor.status === status;
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [doctors, search, department, status]);

  return (
    <div className="space-y-6">
      <DoctorHeader onAddDoctor={() => navigate("/admin/doctors/add")} />
      <DoctorStats />
      <DoctorToolbar
        search={search}
        setSearch={setSearch}
        department={department}
        setDepartment={setDepartment}
        status={status}
        setStatus={setStatus}
      />
      <DoctorTable
        doctors={filteredDoctors}
        onView={(doc) => navigate(`/admin/doctors/${doc.id}`)}
        onEdit={(doc) => navigate(`/admin/doctors/${doc.id}/edit`)}
        onDelete={(doc) => deleteDoctor(doc.id)}   // <-- removes from context
      />
    </div>
  );
}