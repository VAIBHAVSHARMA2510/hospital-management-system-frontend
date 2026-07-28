import { useState } from "react";
import type { Doctor } from "../../../types/doctor";

interface DoctorFormProps {
  initialData?: Doctor;
  onSubmit: (doctor: Doctor) => void;
}

export default function DoctorForm({
  initialData,
  onSubmit,
}: DoctorFormProps) {
  const [doctor, setDoctor] = useState<Doctor>(
    initialData ?? {
      id: 0,
      name: "",
      email: "",
      phone: "",
      department: "",
      specialization: "",
      experience: 0,
      status: "Available",
    }
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setDoctor({
      ...doctor,
      [e.target.name]:
        e.target.name === "experience"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(doctor);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl bg-white p-6 shadow"
    >
      <input
        name="name"
        value={doctor.name}
        onChange={handleChange}
        placeholder="Doctor Name"
        className="w-full rounded border p-2"
      />

      <input
        name="email"
        value={doctor.email}
        onChange={handleChange}
        placeholder="Email"
        className="w-full rounded border p-2"
      />

      <input
        name="phone"
        value={doctor.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="w-full rounded border p-2"
      />

      <input
        name="department"
        value={doctor.department}
        onChange={handleChange}
        placeholder="Department"
        className="w-full rounded border p-2"
      />

      <input
        name="specialization"
        value={doctor.specialization}
        onChange={handleChange}
        placeholder="Specialization"
        className="w-full rounded border p-2"
      />

      <input
        type="number"
        name="experience"
        value={doctor.experience}
        onChange={handleChange}
        placeholder="Experience"
        className="w-full rounded border p-2"
      />

      <select
        name="status"
        value={doctor.status}
        onChange={handleChange}
        className="w-full rounded border p-2"
      >
        <option value="Available">Available</option>
        <option value="On Leave">On Leave</option>
      </select>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-5 py-2 text-white"
      >
        Save Doctor
      </button>
    </form>
  );
}