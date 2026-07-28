export default function AppointmentToolbar() {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow md:flex-row md:items-center md:justify-between">

      <input
        type="text"
        placeholder="Search patient or doctor..."
        className="rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
      />

      <div className="flex gap-3">

        <select className="rounded-lg border border-slate-300 px-3 py-2">

          <option>All Status</option>
          <option>Scheduled</option>
          <option>Completed</option>
          <option>Cancelled</option>

        </select>

        <select className="rounded-lg border border-slate-300 px-3 py-2">

          <option>All Departments</option>
          <option>Cardiology</option>
          <option>Orthopedics</option>
          <option>Neurology</option>
          <option>Dermatology</option>

        </select>

      </div>

    </div>
  );
}