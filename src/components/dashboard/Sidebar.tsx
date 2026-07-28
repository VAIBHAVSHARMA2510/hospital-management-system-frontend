import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCog,
  CalendarDays,
  CreditCard,
  Pill,
  FlaskConical,
  BarChart3,
  Settings,
  LogOut,
  HeartPulse,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/admin/dashboard",
  },
  {
    title: "Patients",
    icon: Users,
    path: "/admin/patients",
  },
  {
    title: "Doctors",
    icon: UserCog,
    path: "/admin/doctors",
  },
  {
    title: "Appointments",
    icon: CalendarDays,
    path: "/admin/appointments",
  },
  {
    title: "Billing",
    icon: CreditCard,
    path: "/admin/billing",
  },
  {
    title: "Pharmacy",
    icon: Pill,
    path: "/admin/pharmacy",
  },
  {
    title: "Laboratory",
    icon: FlaskConical,
    path: "/admin/laboratory",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    path: "/admin/analytics",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/admin/settings",
  },
];


export default function Sidebar() {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white shadow-sm">

      {/* Logo */}

      <div className="flex items-center gap-3 border-b border-slate-200 p-6">

        <div className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 p-3">

          <HeartPulse className="text-white" size={28} />

        </div>

        <div>

          <h2 className="text-xl font-bold text-slate-800">
            Mediora HMS
          </h2>

          <p className="text-xs text-slate-500">
            Admin Panel
          </p>

        </div>

      </div>

      {/* Menu */}

      <nav className="flex-1 space-y-2 p-5">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <Icon size={22} />

              <span className="font-medium">
                {item.title}
              </span>

            </NavLink>
          );
        })}
      </nav>

      {/* User */}

      <div className="border-t border-slate-200 p-5">

        <div className="mb-5 flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
            A
          </div>

          <div>

            <h3 className="font-semibold">
              Admin
            </h3>

            <p className="text-sm text-slate-500">
              administrator@hospital.com
            </p>

          </div>

        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600">

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}