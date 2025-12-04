import { Route, Routes } from "react-router-dom";
import Home from "../../components/home";
import Records from "../../components/records/records";
import PatientsRecord from "../../components/patients/patients";
import Login from "../../components/login/login";
import AppointmentHome from "../../components/appointments/appointments";
import CreateAppointment from "../../components/appointments/create";
import ViewAppointments from "../../components/appointments/view";
import Reports from "../../components/reports/reports";
import Profile from "../../components/profile/profile";
import NotFound from "../notfound/notfound";
import RouteGuard from "./route-guard";
import SignUp from "../../components/signup/signup";
import RequestAccount from "../../components/account-request/account-request";
import { RouteConstants } from "../../constants/route.constants";
import PayPage from "../../components/pay-page/payment";


export default function AppRouter() {
  const { LOGIN, REGISTER, HOME, SIGNUP, APPOINTMENTS, RECORDS, REPORTS, PATIENTS, SETTINGS, PROFILE, WILDCARD } = RouteConstants

  return (
    <Routes>

      <Route path={LOGIN} element={<Login />} />
      <Route path={SIGNUP} element={<RequestAccount />} />

      <Route
        path={HOME}
        element={<RouteGuard element={<Home />} />}
      />
      <Route
        path={REGISTER}
        element={<RouteGuard element={<SignUp />} />}
      />
      <Route
        path={APPOINTMENTS.HOME}
        element={<RouteGuard element={<AppointmentHome />} />}
      />
      <Route
        path={APPOINTMENTS.CREATE}
        element={<RouteGuard element={<CreateAppointment />} />}
      />
      <Route
        path={APPOINTMENTS.VIEW}
        element={<RouteGuard element={<ViewAppointments />} />}
      />
      <Route
        path={RECORDS}
        element={<RouteGuard element={<Records />} />}
      />
      <Route
        path={REPORTS}
        element={<RouteGuard element={<Reports />} />}
      />
      <Route
        path={PATIENTS}
        element={<RouteGuard element={<PatientsRecord />} />}
      />
      <Route
        path={PROFILE}
        element={<RouteGuard element={<Profile />} />} />

      <Route
        path="/pay"
        element={<PayPage />} />

      <Route path={WILDCARD} element={<NotFound />} />
    </Routes>
  );
}
