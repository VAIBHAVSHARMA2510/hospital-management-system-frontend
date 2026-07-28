import DashboardCard from "../../../components/dashboard/DashboardCard";
import Topbar from "../../../components/dashboard/Topbar";
import PatientChart from "../../../components/dashboard/PatientChart";
import RecentAppointments from "../../../components/dashboard/RecentAppointments";
import RecentPatients from "../../../components/dashboard/RecentPatients";
import DepartmentStatistics from "../../../components/dashboard/DepartmentStatistics";
import QuickActions from "../../../components/dashboard/QuickActions";
import BedOccupancy from "../../../components/dashboard/BedOccupancy";
import RecentActivity from "../../../components/dashboard/RecentActivity";

import {
    Users,
    UserCog,
    CalendarDays,
    IndianRupee,
} from "lucide-react";

export default function Dashboard() {
    return (
        <div>

            <Topbar />

            {/* Cards */}

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <DashboardCard
                    title="Total Patients"
                    value="25,430"
                    growth="+12%"
                    color="bg-blue-100 text-blue-600"
                    icon={<Users size={30} />}
                />

                <DashboardCard
                    title="Doctors"
                    value="458"
                    growth="+6%"
                    color="bg-green-100 text-green-600"
                    icon={<UserCog size={30} />}
                />

                <DashboardCard
                    title="Appointments"
                    value="1,248"
                    growth="+18%"
                    color="bg-cyan-100 text-cyan-600"
                    icon={<CalendarDays size={30} />}
                />

                <DashboardCard
                    title="Revenue"
                    value="₹18.5L"
                    growth="+9%"
                    color="bg-orange-100 text-orange-600"
                    icon={<IndianRupee size={30} />}
                />

            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">

                <div className="lg:col-span-2">
                    <PatientChart />
                </div>

                <RecentAppointments />

            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">

                <div className="lg:col-span-2">
                    <RecentPatients />
                </div>

                <DepartmentStatistics />

            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">

                <QuickActions />

                <BedOccupancy />

                <RecentActivity />

            </div>










        </div>
    );
}