import { useParams, useNavigate } from "react-router-dom";
import { useDoctorContext } from "../../../context/DoctorContext";
import DoctorForm from "../../../components/admin/doctors/DoctorForm";
import { ArrowLeft } from "lucide-react";

export default function EditDoctor() {
  const { id } = useParams<{ id: string }>();
  const { getDoctorById, updateDoctor } = useDoctorContext();
  const navigate = useNavigate();

  const doctor = getDoctorById(Number(id));
  if (!doctor) return <p>Doctor not found</p>;

  const handleSubmit = (updated: any) => {
    updateDoctor({ ...doctor, ...updated });
    navigate("/admin/doctors");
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

      <h1 className="text-3xl font-bold">Edit Doctor</h1>

      {/* Correct prop name */}
      <DoctorForm initialData={doctor} onSubmit={handleSubmit} />
    </div>
  );
}