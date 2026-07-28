import { useState } from "react";
import { Link } from "react-router-dom";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    department: "",
    appointmentDate: "",
    appointmentTime: "",
    consultationType: "OPD",
    status: "Scheduled",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);

    // 🔌 Backend API Required
    // POST /appointments
    // PUT /appointments/{id}

    alert("Appointment saved. API will be connected later.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl bg-white p-6 shadow"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div>
          <label className="mb-2 block font-medium">
            Patient Name
          </label>

          <input
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Doctor Name
          </label>

          <input
            name="doctorName"
            value={formData.doctorName}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Department
          </label>

          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Appointment Date
          </label>

          <input
            type="date"
            name="appointmentDate"
            value={formData.appointmentDate}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Appointment Time
          </label>

          <input
            type="time"
            name="appointmentTime"
            value={formData.appointmentTime}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Consultation Type
          </label>

          <select
            name="consultationType"
            value={formData.consultationType}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option>OPD</option>
            <option>Follow-up</option>
            <option>Emergency</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Status
          </label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >
            <option>Scheduled</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>

      </div>

      <div>
        <label className="mb-2 block font-medium">
          Notes
        </label>

        <textarea
          rows={4}
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div className="flex justify-end gap-3">

        <Link
          to="/admin/appointments"
          className="rounded-lg bg-gray-300 px-5 py-3 hover:bg-gray-400"
        >
          Cancel
        </Link>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Save Appointment
        </button>

      </div>
    </form>
  );
}