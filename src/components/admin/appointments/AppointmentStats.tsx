import { CalendarDays, CheckCircle2, Clock3, XCircle } from "lucide-react";
import type { ReactNode } from "react";
export default function AppointmentStats() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Total"
        value="120"
        icon={<CalendarDays size={28} />}
        color="bg-blue-500"
      />

      <StatCard
        title="Scheduled"
        value="68"
        icon={<Clock3 size={28} />}
        color="bg-yellow-500"
      />

      <StatCard
        title="Completed"
        value="41"
        icon={<CheckCircle2 size={28} />}
        color="bg-green-500"
      />

      <StatCard
        title="Cancelled"
        value="11"
        icon={<XCircle size={28} />}
        color="bg-red-500"
      />

    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>

        </div>

        <div className={`rounded-xl p-3 text-white ${color}`}>
          {icon}
        </div>

      </div>

    </div>
  );
}