import { useParams } from "react-router-dom";

export default function EditPatient() {
  const { id } = useParams();

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Edit Patient
        </h1>

        <p className="text-slate-500">
          Update patient information
        </p>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow">

        <p className="mb-6 text-lg font-semibold">
          Editing Patient ID: {id}
        </p>

        <form className="grid gap-6 md:grid-cols-2">

          <div>
            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <input
              type="text"
              defaultValue="Rahul Sharma"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Age
            </label>

            <input
              type="number"
              defaultValue="28"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Gender
            </label>

            <select className="w-full rounded-xl border border-slate-300 p-3">
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Phone
            </label>

            <input
              type="text"
              defaultValue="9876543210"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Assigned Doctor
            </label>

            <input
              type="text"
              defaultValue="Dr. Amit"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Department
            </label>

            <input
              type="text"
              defaultValue="Cardiology"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

        </form>

        <div className="mt-8 flex gap-4">

          <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
            Update Patient
          </button>

          <button className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100">
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}