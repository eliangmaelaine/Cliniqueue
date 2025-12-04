import { useNavigate } from "react-router-dom";
import norecordfound from "../../assets/images/norecordfound.png";
import { Home } from "lucide-react";
import { useEffect, useState } from "react";
import { GetAllAppointments } from "../../services/appointment.service";
import { IAppointment } from "../../interfaces/appointment.interface";

export default function Records() {
  const [isLoading, setIsLoading] = useState(false);
  const [appointments, setAppointments] = useState<IAppointment[]>([]);
  const [noRecordFound, setNoRecordFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const fetchAppointments = async () => {
    try {
      setIsLoading(true);
      const result = await GetAllAppointments();
      const data = typeof result === "string" ? JSON.parse(result) : result;

      if (Array.isArray(data)) {
        const doneAppointments = data.filter(
          (record: IAppointment) => record.status.toLowerCase() === "done"
        );

        setAppointments(doneAppointments);
        setNoRecordFound(doneAppointments.length === 0);
      } else {
        setAppointments([]);
        setNoRecordFound(true);
      }
    } catch (error: any) {
      setErrorMessage(error?.message || "Failed to load appointments");
      setNoRecordFound(true);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </button>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-blue-700">Dental Records</h1>
          <p className="text-gray-600 mt-2">
            View and manage patients’ dental history.
          </p>
        </header>

        {/* Loading */}
        {isLoading && (
          <p className="text-center text-gray-500 mt-20">Loading appointments...</p>
        )}

        {/* Error */}
        {errorMessage && (
          <p className="text-center text-red-500 mt-20">{errorMessage}</p>
        )}

        {!isLoading && !errorMessage && (
          <>
            {noRecordFound ? (
              <div className="text-center text-gray-500 mt-20">
                <img
                  src={norecordfound}
                  alt="No records"
                  className="mx-auto mb-2 w-auto h-auto opacity-80"
                />
                <p className="text-2xl font-bold">No records found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="min-w-full border border-gray-200">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="py-3 px-4 text-left">Patient Name</th>
                      <th className="py-3 px-4 text-left">Date & Time</th>
                      <th className="py-3 px-4 text-left">Reason</th>
                      <th className="py-3 px-4 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.filter((record) => record.status.toLowerCase() === 'done').map((record) => (
                      <tr
                        key={record.id}
                        className="hover:bg-gray-50 border-t border-gray-200"
                      >
                        <td className="py-2 px-4">{record.patientName}</td>
                        <td className="py-2 px-4">
                          {record.date} {record.time}
                        </td>
                        <td className="py-2 px-4">{record.reason || "—"}</td>
                        <td className="py-2 px-4 capitalize font-semibold text-blue-600">
                          {record.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
