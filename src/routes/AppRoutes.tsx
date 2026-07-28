import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/Admin/Dashboard/Dashboard";

import PatientList from "../pages/Admin/Patients/PatientList";
import AddPatient from "../pages/Admin/Patients/AddPatient";
import EditPatient from "../pages/Admin/Patients/EditPatient";
import PatientDetails from "../pages/Admin/Patients/PatientDetails";

import DoctorList from "../pages/Admin/Doctors/DoctorList";
import AddDoctor from "../pages/Admin/Doctors/AddDoctor";
import EditDoctor from "../pages/Admin/Doctors/EditDoctor";
import DoctorDetails from "../pages/Admin/Doctors/DoctorDetails";

import AppointmentList from "../pages/Admin/Appointments/AppointmentList";
import AddAppointment from "../pages/Admin/Appointments/AddAppointment";
import EditAppointment from "../pages/Admin/Appointments/EditAppointment";
import AppointmentDetails from "../pages/Admin/Appointments/AppointmentDetails";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* Admin Routes */}
      <Route path="/admin/*" element={<DashboardLayout />}>

        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />} />

        {/* Patient Routes */}
        <Route path="patients" element={<PatientList />} />
        <Route path="patients/add" element={<AddPatient />} />
        <Route path="patients/:id" element={<PatientDetails />} />
        <Route path="patients/edit/:id" element={<EditPatient />} />

        {/* Doctor Routes */}
        <Route path="doctors" element={<DoctorList />} />
        <Route path="doctors/add" element={<AddDoctor />} />
        <Route path="doctors/:id" element={<DoctorDetails />} />
        <Route path="doctors/:id/edit" element={<EditDoctor />} />

        {/* Appointment Routes */}

        <Route path="appointments" element={<AppointmentList />} />
        <Route path="appointments/add" element={<AddAppointment />} />
        <Route path="appointments/:id" element={<AppointmentDetails />} />
        <Route path="appointments/:id/edit" element={<EditAppointment />} />

      </Route>

    </Routes>
  );
}