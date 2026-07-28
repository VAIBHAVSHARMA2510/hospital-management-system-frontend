import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AddPatient() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "Male",
    phone: "",
    email: "",
    doctor: "",
    department: "Cardiology",
    status: "Admitted",
    address: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    doctor: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setPatient({
      ...patient,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "")
          : value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validate = () => {
    let newErrors = {
      name: "",
      age: "",
      phone: "",
      email: "",
      doctor: "",
      address: "",
    };

    let valid = true;

    // Name
    if (!patient.name.trim()) {
      newErrors.name = "Patient name is required";
      valid = false;
    } else if (!/^[A-Za-z ]+$/.test(patient.name)) {
      newErrors.name = "Only alphabets are allowed";
      valid = false;
    }

    // Age
    if (!patient.age) {
      newErrors.age = "Age is required";
      valid = false;
    } else if (
      Number(patient.age) < 1 ||
      Number(patient.age) > 120
    ) {
      newErrors.age = "Age must be between 1 and 120";
      valid = false;
    }

    // Phone
    if (!patient.phone) {
      newErrors.phone = "Phone number is required";
      valid = false;
    } else if (!/^[6-9]\d{9}$/.test(patient.phone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number";
      valid = false;
    }

    // Email
    if (!patient.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patient.email)
    ) {
      newErrors.email = "Enter a valid email";
      valid = false;
    }

    // Doctor
    if (!patient.doctor.trim()) {
      newErrors.doctor = "Doctor name is required";
      valid = false;
    }

    // Address
    if (!patient.address.trim()) {
      newErrors.address = "Address is required";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    console.log(patient);

    alert("Patient Added Successfully");

    navigate("/admin/patients");
  };

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Add Patient
          </h1>

          <p className="text-slate-500">
            Register a new patient
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/patients")}
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <ArrowLeft size={18} />
          Back
        </button>

      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >

          {/* Name */}

          <div>
            <label>Full Name</label>

            <input
              name="name"
              value={patient.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.name}
            </p>
          </div>

          {/* Age */}

          <div>
            <label>Age</label>

            <input
              type="number"
              name="age"
              value={patient.age}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.age}
            </p>
          </div>

          {/* Gender */}

          <div>
            <label>Gender</label>

            <select
              name="gender"
              value={patient.gender}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          {/* Phone */}

          <div>
            <label>Phone</label>

            <input
              type="tel"
              name="phone"
              value={patient.phone}
              onChange={handleChange}
              maxLength={10}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.phone}
            </p>
          </div>

          {/* Email */}

          <div>
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={patient.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.email}
            </p>
          </div>

          {/* Doctor */}

          <div>
            <label>Assigned Doctor</label>

            <input
              name="doctor"
              value={patient.doctor}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.doctor}
            </p>
          </div>

          {/* Department */}

          <div>
            <label>Department</label>

            <select
              name="department"
              value={patient.department}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
              <option>Pediatrics</option>
              <option>Emergency</option>
            </select>
          </div>

          {/* Status */}

          <div>
            <label>Status</label>

            <select
              name="status"
              value={patient.status}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option>Admitted</option>
              <option>Under Treatment</option>
              <option>Discharged</option>
            </select>
          </div>

          {/* Address */}

          <div className="col-span-2">
            <label>Address</label>

            <textarea
              rows={4}
              name="address"
              value={patient.address}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border p-3"
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.address}
            </p>
          </div>

          {/* Buttons */}

          <div className="col-span-2 flex justify-end gap-4">

            <button
              type="button"
              onClick={() => navigate("/admin/patients")}
              className="rounded-xl border px-6 py-3"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Save Patient
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}