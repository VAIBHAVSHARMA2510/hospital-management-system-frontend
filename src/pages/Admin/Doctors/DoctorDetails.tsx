import { useNavigate, useParams } from "react-router-dom";
import { useDoctorContext } from "../../../context/DoctorContext";
import { ArrowLeft } from "lucide-react";
import type { Doctor } from "../../../types/doctor";

export default function DoctorDetails() {
  const { id } = useParams<{ id: string }>();
  const { getDoctorById } = useDoctorContext();
  const navigate = useNavigate();

  // Pull the doctor from the context (or fallback to the hard‑coded one)
  const doctor: Doctor | undefined = getDoctorById(Number(id));

  // If the context doesn’t have the record yet, keep the temporary data
  const fallback: Doctor = {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    department: "Cardiology",
    specialization: "Heart Specialist",
    experience: 8,
    status: "Available",
  };

  const d = doctor ?? fallback;

  const goBack = () => navigate("/admin/doctors");

  return (
    <div className="space-y-6">
      {/* ← Back button */}
      <button
        onClick={goBack}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to Doctors
      </button>

      <div className="rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold">Doctor Details</h1>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold">Name</h3>
            <p>{d.name}</p>
          </div>
          <div>
            <h3 className="font-semibold">Email</h3>
            <p>{d.email}</p>
          </div>
          <div>
            <h3 className="font-semibold">Phone</h3>
            <p>{d.phone}</p>
          </div>
          <div>
            <h3 className="font-semibold">Department</h3>
            <p>{d.department}</p>
          </div>
          <div>
            <h3 className="font-semibold">Specialization</h3>
            <p>{d.specialization}</p>
          </div>
          <div>
            <h3 className="font-semibold">Experience</h3>
            <p>{d.experience} Years</p>
          </div>
          <div>
            <h3 className="font-semibold">Status</h3>
            <p>{d.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}