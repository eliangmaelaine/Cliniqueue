import { Link } from "react-router-dom";
import {
  Calendar,
  Users,
  ClipboardList,
  BarChart,
  PhilippinePeso
} from "lucide-react";
import ModalService from "../modules/modal/modal";
import { useState, useEffect } from "react";
import { GetTotalPatients, GetTotalRevenue, GetTotalTodayAppointments } from "../services/home.service";
import DentalLoadingSpinner from "../modules/loading/loading.module";
import { secureStorage } from "../services/securestorage.service";

interface Stats {
  todayAppointments: number;
  totalPatients: number;
  revenue: number;
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const _account = secureStorage.get("account");
  const _user = _account ? JSON.parse(_account) : null;
  const username = _user.displayName;

  const [stats, setStats] = useState<Stats>({
    todayAppointments: 0,
    totalPatients: 0,
    revenue: 0,
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const today = new Date();

        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const year = today.getFullYear();
        const formattedDate = `${year}-${month}-${day}`;

        const result = await GetTotalPatients();
        const appointmentToday = await GetTotalTodayAppointments(formattedDate);
        const revenue = await GetTotalRevenue();

        const data = typeof result === "string" ? JSON.parse(result) : result;

        setStats({
          todayAppointments: appointmentToday.totalTodayAppointmentCount ?? 0,
          totalPatients: data.totalPatientCount ?? 0,
          revenue: revenue.totalRevenue,
        });
      } catch (error: any) {
        setErrorMessage(error?.message || "Failed to load latest data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {isLoading && <DentalLoadingSpinner show={isLoading} />}

        <header className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-700">
            Dental CliniQueue Dashboard
          </h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Welcome back, {username}! Manage your clinic efficiently using the
            shortcuts and summary below.
          </p>
          <p className="text-gray-500 text-xs mt-1">
            Current time:{" "}
            {currentTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </header>

        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            {errorMessage}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-6 justify-center">
          <Link
            to="/appointments/view"
            state={{ todayOnly: true }}
            className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition"
          >
            <Calendar className="w-10 h-10 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Appointments Today</p>
              <h3 className="text-2xl font-bold text-gray-800">
                {isLoading ? "..." : stats.todayAppointments ?? 0}
              </h3>
            </div>
          </Link>


          <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition">
            <Users className="w-10 h-10 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Total Patients</p>
              <h3 className="text-2xl font-bold text-gray-800">
                {isLoading ? "..." : stats.totalPatients ?? 0}
              </h3>
            </div>
          </div>

          {/* <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition">
            <PhilippinePeso className="w-10 h-10 text-purple-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Revenue Today</p>
              <h3 className="text-2xl font-bold text-gray-800">
                {isLoading ? "..." : `₱${stats.revenue ?? 0}`}
              </h3>
            </div>
          </div> */}
        </div>


        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-4">
          <Link
            to="/appointments"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <Calendar className="w-10 h-10 text-blue-600 mb-3" />
            <h2 className="text-lg font-semibold">Appointments</h2>
            <p className="text-sm text-gray-500 mt-1">
              View and manage patient appointments
            </p>
          </Link>

          <Link
            to="/patients"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <Users className="w-10 h-10 text-green-600 mb-3" />
            <h2 className="text-lg font-semibold">Patients</h2>
            <p className="text-sm text-gray-500 mt-1">
              Access patient records and profiles
            </p>
          </Link>

          <Link
            to="/records"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <ClipboardList className="w-10 h-10 text-orange-600 mb-3" />
            <h2 className="text-lg font-semibold">Records</h2>
            <p className="text-sm text-gray-500 mt-1">
              Review dental history and treatment notes
            </p>
          </Link>

          <Link
            to="/reports"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <BarChart className="w-10 h-10 text-purple-600 mb-3" />
            <h2 className="text-lg font-semibold">Reports</h2>
            <p className="text-sm text-gray-500 mt-1">
              Generate and review clinic performance reports
            </p>
          </Link>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-xl shadow-md flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mt-6">
          <div>
            <h3 className="text-lg font-semibold text-blue-700 mb-2">
              Tips & Best Practices
            </h3>
            <p className="text-gray-700 text-sm sm:text-base">
              • Verify patient details before scheduling. <br />
              • Update records immediately after each visit. <br />
              • Double-check treatment notes to avoid errors. <br />
              • Use the dashboard cards for quick navigation.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Learn More
          </button>
        </div>

        {isModalOpen && (
          <ModalService
            header="Dental Clinic Best Practices"
            subHeader="Workflow & Patient Care"
            bodyText={`• Always verify patient details before scheduling.\n• Keep records up-to-date after every visit.\n• Double-check treatment notes to avoid errors.\n• Use the dashboard for quick navigation between modules.`}
            buttonText="Got it!"
            onButtonClick={() => setIsModalOpen(false)}
            onClose={() => setIsModalOpen(false)}
            readonly={false}
          />
        )}
      </div>
    </div>
  );
}
