import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Ban, Filter, Pencil, Eye, File, Plus } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import ModalService from "../../modules/modal/modal";
import { IAppointment } from "../../interfaces/appointment.interface";
import { DeleteAppointment, GetAllAppointments, UpdateAppointment } from "../../services/appointment.service";
import noRecordfoundImg from "../../assets/images/norecordfound.png";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import EditAppointmentModal from "../../modules/modal/modal-edit";
import ViewAppointmentModal from "../../modules/modal/view-details.modal";
import InvoiceModal from "../../modules/modal/invoice";

interface ViewAppointmentsProps {
  todayOnly?: boolean;
}

export default function ViewAppointments({ todayOnly }: ViewAppointmentsProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const todayOnlyFromHome = location.state?.todayOnly ?? false;
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [appointments, setAppointments] = useState<IAppointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<IAppointment | null>(null);
  const [editingAppointment, setEditingAppointment] = useState<IAppointment | null>(null);
  const [invoiceModalData, setInvoiceModalData] = useState<IAppointment | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [filterToday, setFilterToday] = useState(todayOnlyFromHome || false);
  const [errorDelete, setErrorDelete] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);
  const [noRecordFound, setNoRecordFound] = useState(false);

  const fetchAppointments = async () => {
    try {
      setIsLoading(true);
      const result = await GetAllAppointments();
      const data = typeof result === "string" ? JSON.parse(result) : result;

      if (Array.isArray(data) && data.length > 0) {
        setAppointments(data);
        setNoRecordFound(false);
      } else {
        setAppointments([]);
        setNoRecordFound(true);
      }
    } catch (error: any) {
      setErrorMessage(error?.message || "Failed to load appointments");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    if (selectedAppointment || editingAppointment || invoiceModalData) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedAppointment, editingAppointment, invoiceModalData]);

  const getStatusColor = (status: IAppointment["status"]) => {
    switch (status.toLowerCase()) {
      case "done": return "bg-green-100";
      case "pending": return "bg-orange-100";
      case "missed": return "bg-red-100";
      default: return "";
    }
  };

  const toggleFilter = (status: string) => {
    setActiveFilters(prev =>
      prev.includes(status) ? prev.filter(f => f !== status) : [...prev, status]
    );
  };

  const filteredAppointments = appointments.filter(appt => {
    const apptDate = new Date(appt.date);
    const today = new Date();

    const matchesStatus =
      activeFilters.length === 0 ||
      activeFilters.includes(appt.status) ||
      activeFilters.includes(appt.status.charAt(0).toUpperCase() + appt.status.slice(1));

    const matchesToday =
      !filterToday ||
      appt.date === today.toISOString().split("T")[0];

    const matchesDateRange =
      (!startDate || apptDate >= new Date(startDate)) &&
      (!endDate || apptDate <= new Date(endDate));

    return matchesStatus && matchesToday && matchesDateRange;
  });

  const handleEditSave = async (updated: IAppointment) => {
    if (!updated.id) return;

    try {
      setIsLoading(true);
      await UpdateAppointment(updated);
      await fetchAppointments();
      setEditingAppointment(null);
    } catch (error: any) {
      console.error(error);
      alert("Failed to save appointment. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = async (id: string) => {
    try {
      setIsLoading(true);
      await DeleteAppointment(id);
      await fetchAppointments();
    } catch (error: any) {
      setErrorDelete(true);
    } finally {
      setIsLoading(false);
    }
  };

  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    const dateTimeA = new Date(`${a.date}T${a.time}`);
    const dateTimeB = new Date(`${b.date}T${b.time}`);
    return dateTimeB.getTime() - dateTimeA.getTime();
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8 relative">
      {isLoading && <DentalLoadingSpinner show={true} overlayOpacity={0.5} />}

      <div className="max-w-5xl mx-auto relative">
        {/* Back Button */}
        <button
          onClick={() => navigate("/appointments")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Appointments Dashboard
        </button>

        {noRecordFound ? (
          <div className="text-center text-gray-500 mt-20">
            <img src={noRecordfoundImg} alt="No records" className="mx-auto mb-2 w-auto h-auto opacity-80" />
            <p className="text-2xl font-bold">No records found.</p>
            <div className="flex justify-center mt-4">
              <button
                onClick={() => navigate("/appointments/create")}
                className="flex items-center justify-center gap-2 w-56 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} /> Create Appointment
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-3xl font-bold text-blue-700">View Appointments</h1>
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setFilterOpen(!filterOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  <Filter className="w-4 h-4" />
                  Filter
                </button>

                {filterOpen && (
                  <div className="absolute right-0 mt-2 bg-white border rounded shadow-lg p-4 w-64 z-10 space-y-3">
                    <p className="font-semibold text-gray-700">Filter by Status</p>
                    {["Pending", "Done", "Missed"].map(status => (
                      <label
                        key={status}
                        className="flex items-center space-x-2 text-gray-700 capitalize cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={activeFilters.includes(status)}
                          onChange={() => toggleFilter(status)}
                          className="w-4 h-4 accent-blue-600"
                        />
                        <span>{status}</span>
                      </label>
                    ))}
                    <hr className="my-2" />
                    <p className="font-semibold text-gray-700">Filter by Date</p>
                    <div className="flex flex-col space-y-2">
                      <label className="text-sm text-gray-600">From:</label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        max={endDate || undefined}
                        className="border p-1 rounded"
                      />
                      <label className="text-sm text-gray-600">To:</label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        min={startDate || undefined}
                        className="border p-1 rounded"
                      />
                      <label className="flex items-center space-x-2 text-gray-700">
                        <input
                          type="checkbox"
                          checked={filterToday}
                          onChange={(e) => setFilterToday(e.target.checked)}
                          className="w-4 h-4 accent-blue-600"
                        />
                        <span>Show only today</span>
                      </label>
                    </div>
                    <div className="flex justify-between mt-3">
                      <button
                        onClick={() => {
                          setActiveFilters([]);
                          setStartDate("");
                          setEndDate("");
                          setFilterToday(false);
                        }}
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Clear all
                      </button>
                      <button
                        onClick={() => setFilterOpen(false)}
                        className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {errorMessage && (
              <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{errorMessage}</div>
            )}

            <div className="overflow-x-auto">
              <table className="min-w-full bg-white rounded-lg shadow-md">
                <thead>
                  <tr className="bg-blue-100 text-center">
                    <th className="px-4 py-2">Patient Name</th>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Time</th>
                    <th className="px-4 py-2">Notes</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {sortedAppointments.length > 0 ? (
                    sortedAppointments.map(appt => (
                      <tr
                        key={appt.id}
                        className={`border-b hover:bg-gray-50 transition-colors ${getStatusColor(appt.status)}`}
                      >
                        <td className="px-4 py-2">{appt.patientName}</td>
                        <td className="px-4 py-2">{appt.date}</td>
                        <td className="px-4 py-2">{appt.time}</td>
                        <td className="px-4 py-2">{appt.notes}</td>
                        <td className="px-4 py-2 capitalize font-semibold">{appt.status}</td>
                        <td className="flex px-4 py-2 space-x-2 items-center justify-center">
                          <button
                            onClick={() => setSelectedAppointment(appt)}
                            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            <Eye size={20} />
                          </button>
                          <button
                            onClick={() => setEditingAppointment(appt)}
                            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                          >
                            <Pencil size={20} />
                          </button>

                          {!appt.hasInvoice ? (
                            <button
                              onClick={() => setInvoiceModalData(appt)}
                              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                            >
                              <Plus size={20} />
                            </button>
                          ) : (
                            <button
                              onClick={() => setInvoiceModalData(appt)}
                              className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                            >
                              <File size={20} />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              setAppointmentToDelete(appt.id);
                              setConfirmDelete(true);
                            }}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                          >
                            <Ban size={20} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center text-gray-500 py-4 italic">
                        No appointments match the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modals */}
        {selectedAppointment && (
          <ViewAppointmentModal
            appointment={selectedAppointment}
            onClose={() => setSelectedAppointment(null)}
          />
        )}

        {editingAppointment && (
          <EditAppointmentModal
            appointment={editingAppointment}
            onSave={async (updated) => await handleEditSave(updated)}
            onClose={() => setEditingAppointment(null)}
          />
        )}

        {errorDelete && (
          <ModalService
            header="Error!"
            buttonText="OK"
            bodyText="Unable to delete the current appointment. Please try again later."
            onButtonClick={() => setErrorDelete(false)}
          />
        )}

        {confirmDelete && appointmentToDelete && (
          <ModalService
            header="Are you sure?"
            subHeader="Delete Appointment"
            bodyText="Do you really want to delete this appointment? This action cannot be undone."
            buttonText="Yes, Delete"
            readonly={false}
            showCancelButton={true}
            cancelButtonText="Cancel"
            onButtonClick={async () => {
              setConfirmDelete(false);
              await handleDelete(appointmentToDelete);
              setAppointmentToDelete(null);
            }}
            onCancelClick={() => {
              setConfirmDelete(false);
              setAppointmentToDelete(null);
            }}
          />
        )}

        {invoiceModalData && (
          <InvoiceModal
            onClose={async () => {
              setInvoiceModalData(null);
              await fetchAppointments();
            }}
            existingInvoice={invoiceModalData} />
        )}
      </div>
    </div>
  );
}
