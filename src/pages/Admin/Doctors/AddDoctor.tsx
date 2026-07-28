import DoctorForm from "../../../components/admin/doctors/DoctorForm";
import type { Doctor } from "../../../types/doctor";
import { useDoctorContext } from "../../../context/DoctorContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AddDoctor() {
  const { addDoctor } = useDoctorContext();
  const navigate = useNavigate();

  const handleSubmit = (doctor: Doctor) => {
    addDoctor(doctor);           // persist the new doctor
    navigate("/admin/doctors");  // go back to the list
  };

  const goBack = () => navigate("/admin/doctors");

  return (
    <div className="space-y-6">
      <button
        onClick={goBack}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to Doctors
      </button>

      <h1 className="text-3xl font-bold">Add Doctor</h1>

      <DoctorForm onSubmit={handleSubmit} />
    </div>
  );
}