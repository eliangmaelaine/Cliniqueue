import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, Ban, Trash2 } from "lucide-react";
import { IPatient } from "../../interfaces/patient.interface";
import { GetAllPatientsData, DeletePatient } from "../../services/patients.service";
import norecordfound from "../../assets/images/norecordfound.png";
import DentalLoadingSpinner from "../../modules/loading/loading.module";
import ModalService from "../../modules/modal/modal";

export default function PatientsRecord() {
  const [isLoading, setIsLoading] = useState(false);
  const [patient, setPatient] = useState<IPatient[]>([]);
  const [noRecordFound, setNoRecordFound] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [ageFilter, setAgeFilter] = useState<number | "">("");
  const [startDOB, setStartDOB] = useState("");
  const [endDOB, setEndDOB] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const navigate = useNavigate();

  const fetchPatientData = async () => {
    try {
      setIsLoading(true);
      const result = await GetAllPatientsData();
      const patientsArray = result?.data || [];
      if (patientsArray.length > 0) {
        setPatient(patientsArray);
        setNoRecordFound(false);
      } else {
        setPatient([]);
        setNoRecordFound(true);
      }
    } catch (error) {
      setPatient([]);
      setNoRecordFound(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;

    try {
      setIsLoading(true);
      await DeletePatient(deleteId);
      setPatient((prev) => prev.filter((p) => p.id !== deleteId));
      setShowDeleteModal(false);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const openDeleteModal = (id: string) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setAgeFilter("");
    setStartDOB("");
    setEndDOB("");
  };

  const filteredPatients = patient.filter((p) => {
    const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const ageMatch = ageFilter === "" || p.age === ageFilter;
    const dobMatch =
      (!startDOB || new Date(p.dob) >= new Date(startDOB)) &&
      (!endDOB || new Date(p.dob) <= new Date(endDOB));

    return nameMatch && ageMatch && dobMatch;
  });

  const highlightMatch = (text: string) => {
    const regex = new RegExp(`(${searchTerm})`, "gi");
    return searchTerm
      ? text.split(regex).map((part, i) =>
        regex.test(part) ? (
          <span key={i} className="bg-yellow-200 rounded px-1">
            {part}
          </span>
        ) : (
          part
        )
      )
      : text;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {isLoading && <DentalLoadingSpinner show={true} overlayOpacity={0.5} />}

      {showDeleteModal && (
        <ModalService
          header="Confirm Delete"
          subHeader="This action cannot be undone."
          bodyText="Are you sure you want to delete this patient record?"
          buttonText="Delete"
          icon={<Trash2 className="w-12 h-12 text-red-600" />}
          showCancelButton={true}
          cancelButtonText="Cancel"
          onCancelClick={() => setShowDeleteModal(false)}
          onButtonClick={handleDeleteConfirm}
          onClose={() => setShowDeleteModal(false)}
        />
      )}

      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-blue-600 hover:text-blue-800 mb-6 transition"
        >
          <Home className="w-5 h-5 mr-2" /> Back to Home
        </button>

        {noRecordFound && (
          <div className="text-center text-gray-500 mt-32">
            <img
              src={norecordfound}
              alt="No records"
              className="mx-auto mb-4 w-48 h-auto opacity-80"
            />
            <p className="text-2xl font-semibold">No records found.</p>
          </div>
        )}

        {!noRecordFound && (
          <div>
            <header className="mb-6">
              <h1 className="text-3xl font-bold text-blue-700">Patient Records</h1>
              <p className="text-gray-600 mt-1">Search and filter registered patients.</p>
            </header>

            <div className="mb-6 bg-white p-4 rounded-lg shadow-md flex flex-wrap gap-4 items-end">

              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-72 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="number"
                placeholder="Filter by age"
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value ? parseInt(e.target.value) : "")}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="date"
                value={startDOB}
                onChange={(e) => setStartDOB(e.target.value)}
                className="w-40 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="date"
                value={endDOB}
                onChange={(e) => setEndDOB(e.target.value)}
                className="w-40 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={clearFilters}
                className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition shadow-sm"
              >
                Clear Filters
              </button>
            </div>

            <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
              <table className="min-w-full border border-gray-200">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="py-3 px-4 text-left">Name</th>
                    <th className="py-3 px-4 text-left">Birthday</th>
                    <th className="py-3 px-4 text-left">Age</th>
                    <th className="py-3 px-4 text-left">Gender</th>
                    <th className="py-3 px-4 text-left">Civil Status</th>
                    <th className="py-3 px-4 text-left">Medical History</th>
                    <th className="py-3 px-4 text-left">Insurance Info</th>
                    <th className="py-3 px-4 text-left">Registered Date</th>
                    <th className="py-3 px-4 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredPatients.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 border-t border-gray-200">
                      <td className="py-2 px-4 font-medium">{highlightMatch(p.name)}</td>
                      <td className="py-2 px-4">{p.dob}</td>
                      <td className="py-2 px-4">{p.age}</td>
                      <td className="py-2 px-4">{p.gender}</td>
                      <td className="py-2 px-4">{p.civilStatus}</td>
                      <td className="py-2 px-4">{p.medicalHistory}</td>
                      <td className="py-2 px-4">{p.insuranceInfo}</td>
                      <td className="py-2 px-4">{new Date(p.createdDate).toLocaleDateString()}</td>

                      <td className="py-2 px-4">
                        <button
                          onClick={() => openDeleteModal(p.id)}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                          title="Delete patient"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan={9} className="text-center py-4 text-gray-500">
                        No matching records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
