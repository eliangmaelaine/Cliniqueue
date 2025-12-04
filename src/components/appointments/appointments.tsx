import { useState } from "react";
import { PlusCircle, CalendarCheck, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ModalService from "../../modules/modal/modal";

export default function AppointmentHome() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back to Home Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </button>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-blue-700">
            Appointments Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Quickly manage your appointments using the options below.
          </p>
        </header>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <Link
            to="/appointments/create"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <PlusCircle className="w-10 h-10 text-green-600 mb-3" />
            <h2 className="text-lg font-semibold">Create Appointment</h2>
            <p className="text-sm text-gray-500 mt-1">
              Schedule new patient appointments
            </p>
          </Link>

          <Link
            to="/appointments/view"
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center text-center"
          >
            <CalendarCheck className="w-10 h-10 text-blue-600 mb-3" />
            <h2 className="text-lg font-semibold">View Appointments</h2>
            <p className="text-sm text-gray-500 mt-1">
              Check and manage upcoming appointments
            </p>
          </Link>
        </div>

        {/* Quick Tips / Info Section */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-blue-700 mb-2">Quick Tips</h3>
          <ul className="list-disc list-inside text-gray-700">
            <li>Always confirm patient details before scheduling.</li>
            <li>Use the “View Appointments” section to track your schedule.</li>
            <li>Cancel or reschedule appointments as needed to avoid conflicts.</li>
          </ul>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Learn More
          </button>
        </div>

        {/* Sample Modal */}
        {isModalOpen && (
          <ModalService
            header="Appointments Info"
            subHeader="Tips & Tricks"
            bodyText="Use the appointment dashboard to efficiently manage patient scheduling. Make sure to always double-check dates and times to avoid conflicts."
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
